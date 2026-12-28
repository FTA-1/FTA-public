/* FTA SnapLog OCR engine v1 — local-only Tesseract.js 7.0.0.
 * Parser regression coverage lives in tests/snaplog-ocr.test.cjs.
 * Images and OCR text remain in this browser. No network API or AI service is called.
 */
(function () {
  'use strict';

  var workerPromise = null;
  var runtimePromise = null;
  var progressCallback = null;
  var CONSENT_KEY = 'fta_snaplog_ocr_download_consent_v1';

  function asset(path) {
    return new URL(path, document.baseURI).toString();
  }

  function loadRuntime() {
    if (window.Tesseract && typeof window.Tesseract.createWorker === 'function') {
      return Promise.resolve();
    }
    if (!runtimePromise) {
      runtimePromise = new Promise(function (resolve, reject) {
        var script = document.createElement('script');
        script.async = true;
        script.src = asset('vendor/tesseract/tesseract.min.js');
        script.onload = function () {
          if (window.Tesseract && typeof window.Tesseract.createWorker === 'function') resolve();
          else reject(new Error('Local OCR runtime did not initialize.'));
        };
        script.onerror = function () {
          runtimePromise = null;
          reject(new Error('Local OCR runtime could not be downloaded. Connect to the internet and retry.'));
        };
        document.head.appendChild(script);
      }).catch(function (error) {
        runtimePromise = null;
        throw error;
      });
    }
    return runtimePromise;
  }

  function requestDownloadConsent() {
    try {
      if (window.localStorage.getItem(CONSENT_KEY) === 'accepted') return true;
    } catch (_) {}
    var accepted = window.confirm(
      'Before the first OCR run, SnapLog may download up to about 9 MB of local OCR files (less if already cached). The files are hosted by Forex Trading Academy and cached for offline reuse. Your screenshots and extracted text stay on this device and are not uploaded. Continue?'
    );
    if (accepted) {
      try { window.localStorage.setItem(CONSENT_KEY, 'accepted'); } catch (_) {}
    }
    return accepted;
  }

  function getWorker(onProgress) {
    progressCallback = typeof onProgress === 'function' ? onProgress : null;
    return loadRuntime().then(function () {
      if (!workerPromise) {
        workerPromise = window.Tesseract.createWorker('eng', 1, {
          workerPath: asset('vendor/tesseract/worker.min.js'),
          corePath: asset('vendor/tesseract/core/'),
          langPath: asset('vendor/tesseract/lang/'),
          gzip: false,
          cacheMethod: 'write',
          logger: function (message) {
            if (typeof progressCallback === 'function' && message) progressCallback(message);
          }
        }).catch(function (error) {
          workerPromise = null;
          throw error;
        });
      }
      return workerPromise;
    });
  }

  function clean(value) {
    return String(value || '').replace(/\s+/g, ' ').replace(/^[\s:|]+|[\s|]+$/g, '').trim();
  }

  function linesOf(text) {
    return String(text || '').replace(/\r/g, '\n').split('\n').map(clean).filter(Boolean);
  }

  function findValue(lines, labels) {
    var re = new RegExp('^\\s*(?:' + labels.join('|') + ')\\s*(?:[:：=]|\\s)\\s*(.*?)\\s*$', 'i');
    var labelOnly = new RegExp('^\\s*(?:' + labels.join('|') + ')\\s*[:：=]?\\s*$', 'i');
    for (var i = 0; i < lines.length; i++) {
      var match = lines[i].match(re);
      if (match && match[1]) return clean(match[1]);
      if (labelOnly.test(lines[i]) || match) {
        for (var j = i + 1; j < Math.min(lines.length, i + 3); j++) {
          if (lines[j]) return clean(lines[j]);
        }
      }
    }
    return '';
  }

  function numberValue(value) {
    if (!value) return '';
    var s = String(value).replace(/\s/g, '').replace(/[^0-9,.-]/g, '');
    var comma = s.lastIndexOf(',');
    var dot = s.lastIndexOf('.');
    if (comma >= 0 && dot >= 0) {
      if (comma > dot) s = s.replace(/\./g, '').replace(',', '.');
      else s = s.replace(/,/g, '');
    } else if (comma >= 0) {
      if (/,[0-9]{1,2}$/.test(s)) s = s.replace(',', '.');
      else s = s.replace(/,/g, '');
    }
    var match = s.match(/[+-]?\d+(?:\.\d+)?/);
    return match ? match[0] : '';
  }

  function dateValue(value) {
    if (!value) return '';
    var s = clean(value).replace(/^[('"]+|[)'",]+$/g, '').trim();
    var date = null, time = null, m;
    var months = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
    function make(y, mo, d, hh, mm, ss, ampm) {
      y = Number(y); mo = Number(mo); d = Number(d);
      hh = Number(hh); mm = Number(mm); ss = Number(ss || 0);
      if (ampm) {
        if (hh < 1 || hh > 12) return '';
        if (ampm.toUpperCase() === 'AM') hh = hh === 12 ? 0 : hh;
        else hh = hh === 12 ? 12 : hh + 12;
      }
      if (y < 1000 || mo < 1 || mo > 12 || d < 1 || hh < 0 || hh > 23 || mm < 0 || mm > 59 || ss < 0 || ss > 59) return '';
      var check = new Date(Date.UTC(y, mo - 1, d));
      if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return '';
      return String(y).padStart(4,'0')+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0')+
        'T'+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0');
    }
    var timeRe = /(?:^|[ T,]+)(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?\s*$/i;
    var tm = s.match(timeRe);
    if (!tm) return '';
    time = {h:tm[1],m:tm[2],s:tm[3] || '00',ap:tm[4] || ''};
    var ds = s.slice(0, tm.index).trim().replace(/[T,]+$/,'').trim();
    if ((m = ds.match(/^(\d{4})[./-](\d{1,2})[./-](\d{1,2})$/))) {
      date = {y:m[1],mo:m[2],d:m[3]};
    } else if ((m = ds.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})$/))) {
      date = {y:m[3],mo:months[m[2].slice(0,3).toLowerCase()],d:m[1]};
    } else if ((m = ds.match(/^([A-Za-z]{3,})\s+(\d{1,2}),?\s+(\d{4})$/))) {
      date = {y:m[3],mo:months[m[1].slice(0,3).toLowerCase()],d:m[2]};
    } else if ((m = ds.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/))) {
      var a=Number(m[1]), b=Number(m[2]);
      /* Resolve only when one component cannot be a month. Otherwise do not
         guess between DD/MM and MM/DD; let the trader confirm the date. */
      if (a > 12 && b <= 12) date = {y:m[3],mo:b,d:a};
      else if (b > 12 && a <= 12) date = {y:m[3],mo:a,d:b};
      else return '';
    }
    if (!date || !date.mo) return '';
    return make(date.y,date.mo,date.d,time.h,time.m,time.s,time.ap);
  }

  function parse(text, confidence, headerText) {
    var lines = linesOf(text);
    var headerLines = linesOf(headerText || '');
    var summaryLines = lines.concat(headerLines);
    var reviewFlags = [];
    var raw = {
      ref: findValue(lines, ['Ticket(?: number)?', 'Deal(?: number)?', 'Order(?: number)?', 'Position(?: id)?', 'Reference']),
      pair: findValue(lines, ['Symbol', 'Instrument', 'Market']),
      dir: findValue(lines, ['Type', 'Direction', 'Side']),
      lots: findValue(lines, ['Volume', 'Lots?', 'Size']),
      open: findValue(lines, ['Open price', 'Entry price', 'Price opened']),
      close: findValue(lines, ['Close price', 'Exit price', 'Price closed']),
      ot: findValue(lines, ['Open time', 'Time opened', 'Opened']),
      ct: findValue(lines, ['Close time', 'Time closed', 'Closed']),
      closedBy: findValue(lines, ['Closed by', 'Close reason', 'Reason']),
      sl: findValue(lines, ['Stop loss', 'S/L', 'SL']),
      tp: findValue(lines, ['Take profit', 'T/P', 'TP']),
      pl: findValue(lines, ['Profit(?:/Loss)?', 'P/L', 'Result', 'Net profit']),
      swap: findValue(lines, ['Swap']),
      comm: findValue(lines, ['Commission', 'Comm'])
    };

    /* Exness summary rows are frequently misread by OCR:
       "@ XAU/USD247" can become "FF XAU/USD247". Find the instrument token
       on a broker summary row instead of depending on the @ glyph. */
    var symbolTokenPattern = /\b([A-Z]{2,5}\/[A-Z0-9]{3,10}|BTC|ETH|XAU|XAG|(?:EUR|GBP|AUD|NZD|USD|CAD|CHF|JPY|ZAR){2}[A-Z0-9]*)\b/i;
    var taggedSummaryLines = summaryLines.filter(function (line) {
      return (symbolTokenPattern.test(line) || /^\s*@\s*(?:sic|src)\s+si\b/i.test(line)) &&
        (/@|^\s*F{1,2}\s+/i.test(line) || /\bTP\b|\bSL\b/i.test(line) ||
          /[+-]?\s*[$€£R]?\s*[0-9][0-9.,]*\s*(?:USD|EUR|GBP|ZAR|AUD|CAD|CHF|JPY|NZD)\b/i.test(line));
    });

    /* Some Exness BTC headers are consistently OCR'd as "sic si" or
       "src si". Correct only these exact summary-header substitutions. */
    var taggedSymbols = [];
    taggedSummaryLines.forEach(function (line) {
      var symbolMatch = line.match(symbolTokenPattern);
      if (symbolMatch) taggedSymbols.push(symbolMatch[1]);
      if (/^\s*@\s*(?:sic|src)\s+si\b/i.test(line)) taggedSymbols.push('BTC');
    });
    var distinctSymbols = taggedSymbols.filter(function (value, index, all) {
      return all.indexOf(value) === index;
    });
    /* A broker-tagged summary row is stronger evidence than a possibly
       corrupted value beside the Symbol label. Reconcile both OCR passes:
       one unique summary symbol wins; conflicting summary symbols are left
       blank for trader review instead of silently keeping a bad label value. */
    if (distinctSymbols.length === 1) {
      raw.pair = distinctSymbols[0];
    } else if (distinctSymbols.length > 1) {
      raw.pair = '';
      reviewFlags.push('Conflicting symbol readings were found in broker summary rows. Confirm the instrument from the screenshot.');
    }

    /* The full-image pass is the primary source for signed broker P/L.
       The enlarged crop is a secondary symbol-recovery pass and may lose a
       minus sign. Use one unambiguous summary amount from the full image;
       consult the crop only when the full-image pass has no P/L amount. */
    function summaryMoneyCandidates(sourceLines) {
      var candidates = [];
      var money = /([+-]\s*)?[$€£R]?\s*([0-9][0-9.,]*)\s*(USD|EUR|GBP|ZAR|AUD|CAD|CHF|JPY|NZD)\b/i;
      sourceLines.forEach(function (line) {
        if (/^\s*(?:swap|commission|comm)\b/i.test(line) ||
            /^\s*(?:open|close)\s*(?:price|time)\b/i.test(line)) return;
        if (!/^\s*(?:@|F{1,2}\s)/i.test(line)) return;
        var match = line.match(money);
        if (!match) return;
        var sign = match[1] && match[1].replace(/\s/g, '') === '-' ? '-' : '';
        var amount = numberValue(sign + match[2]);
        if (amount) candidates.push({ value: amount, currency: match[3].toUpperCase() });
      });
      return candidates.filter(function (candidate, index, all) {
        return all.findIndex(function (other) {
          return other.value === candidate.value && other.currency === candidate.currency;
        }) === index;
      });
    }

    var primaryPL = summaryMoneyCandidates(lines);
    var secondaryPL = summaryMoneyCandidates(headerLines);
    if (primaryPL.length === 1) {
      /* The broker summary row outranks a generic Profit line that may belong
         to an overlapping panel or a different trade in the same screenshot. */
      raw.pl = primaryPL[0].value + ' ' + primaryPL[0].currency;
    } else if (primaryPL.length > 1) {
      raw.pl = '';
      reviewFlags.push('Multiple P/L readings in the full screenshot. Confirm the broker-reported amount and sign.');
    } else if (!raw.pl && primaryPL.length === 0 && secondaryPL.length === 1) {
      raw.pl = secondaryPL[0].value + ' ' + secondaryPL[0].currency;
    } else if (!raw.pl && primaryPL.length === 0 && secondaryPL.length > 1) {
      reviewFlags.push('Multiple P/L readings in the enlarged header. Confirm the broker-reported amount and sign.');
    }

    /* Backward-compatible parsing when callers provide one combined OCR
       string rather than separately identified passes. */
    var summaryPLConflict = false;
    /* Broker summary rows often contain "Buy 0.05 at ..." without field labels. */
    if (!raw.ref) {
      var refLine = lines.find(function (line) { return /^#\s*\d{5,}$/.test(line); });
      if (refLine) raw.ref = refLine.replace(/^#\s*/, '');
    }
    if (!raw.dir || !raw.lots) {
      for (var i = 0; i < lines.length; i++) {
        /* Tesseract commonly reads SELL as "Sel!" or "SEI". Normalise only
           the side token, then parse the volume and entry prices as usual. */
        var tradeLine = lines[i].replace(/^\s*SEL[!1I](?=\s)/i, function (token) {
          return token.replace(/SEL[!1I]/i, 'SELL');
        });
        var summary = tradeLine.match(/^\s*(BUY|SELL)\s+([0-9][0-9.,]*)\s+AT\b/i);
        if (summary) {
          if (!raw.dir) raw.dir = summary[1];
          if (!raw.lots) raw.lots = summary[2];
          break;
        }
      }
    }
    if (!raw.pl && !summaryPLConflict && headerText === undefined) {
      /* P/L may wrap onto another OCR line or be repeated by the two OCR
         passes. Compare normalized amount+currency, not raw line count. */
      var moneyPattern = /[+-]?\s*[$€£R]?\s*[0-9][0-9.,]*\s*(USD|EUR|GBP|ZAR|AUD|CAD|CHF|JPY|NZD)\b/i;
      var plCandidates = [];
      lines.forEach(function (line) {
        if (/^\s*(?:swap|commission|comm)\b/i.test(line) ||
            /^\s*(?:open|close)\s*(?:price|time)\b/i.test(line)) return;
        var match = line.match(moneyPattern);
        if (!match) return;
        var amount = numberValue(match[0]);
        if (amount) plCandidates.push({ value: amount, currency: match[1].toUpperCase() });
      });
      var distinctPL = plCandidates.filter(function (candidate, index, all) {
        return all.findIndex(function (other) {
          return other.value === candidate.value && other.currency === candidate.currency;
        }) === index;
      });
      if (distinctPL.length === 1) raw.pl = distinctPL[0].value + ' ' + distinctPL[0].currency;
      else if (distinctPL.length > 1) {
        reviewFlags.push('Multiple P/L readings were found across OCR lines. Confirm the broker-reported amount and sign from the screenshot.');
      }
    }
    var currencyMatch = raw.pl.match(/[+-]?\s*[\d.,]+\s*([A-Z]{3,5})\b/i);
    var draft = {
      ref: raw.ref.replace(/[^\w#-]/g, ''),
      pair: clean(raw.pair),
      dir: (function () {
        var side = clean(raw.dir).toUpperCase().replace(/[!1I|]/g, 'L');
        return /^SELL{0,2}$/.test(side) && side.length >= 3 ? 'SELL' :
          (/^BUY$/.test(side) ? 'BUY' : '');
      })(),
      lots: numberValue(raw.lots),
      open: numberValue(raw.open),
      close: numberValue(raw.close),
      ot: dateValue(raw.ot),
      ct: dateValue(raw.ct),
      closedBy: /\bSL\b|STOP\s*LOSS/i.test(raw.closedBy) ? 'SL' :
        (/\bTP\b|TAKE\s*PROFIT/i.test(raw.closedBy) ? 'TP' :
          (/\b(?:MANUAL|USER|CLIENT|TRADER)\b/i.test(raw.closedBy) ? 'MANUAL' : '')),
      tp: numberValue(raw.tp),
      sl: numberValue(raw.sl),
      pl: numberValue(raw.pl),
      plCurrency: currencyMatch ? currencyMatch[1].toUpperCase() : '',
      timeSecondsPresent: /:\d{2}:\d{2}/.test(raw.ot) || /:\d{2}:\d{2}/.test(raw.ct),
      swap: numberValue(raw.swap),
      comm: numberValue(raw.comm),
      tf: '',
      confidence: Number(confidence) || 0,
      missing: [],
      reviewFlags: reviewFlags,
      rawText: String(text || '')
    };
    ['ref','pair','dir','lots','open','close','ot','ct','closedBy','tp','sl','pl'].forEach(function (key) {
      if (!draft[key]) draft.missing.push(key);
    });
    return draft;
  }

  function releaseWorker() {
    var current = workerPromise;
    workerPromise = null;
    if (!current) return Promise.resolve();
    return current.then(function (worker) {
      return worker.terminate();
    }).catch(function () {
      // Closing SnapLog should remain safe even if OCR was interrupted.
    });
  }

  function recognize(file, onProgress) {
    return getWorker(onProgress).then(function (worker) {
      return worker.recognize(file).then(function (fullResult) {
        var fullData = fullResult && fullResult.data ? fullResult.data : {};
        var fullText = fullData.text || '';
        /* Re-read the broker summary strip enlarged. Do not invent a symbol
           if neither OCR pass can identify it. */
        if (typeof window.createImageBitmap !== 'function' || !document.createElement) {
          return { text: fullText, fullText: fullText, headerText: '', confidence: fullData.confidence || 0 };
        }
        return window.createImageBitmap(file).then(function (bitmap) {
          var cropHeight = Math.max(1, Math.floor(bitmap.height * 0.20));
          var scale = Math.min(2, 4096 / Math.max(1, bitmap.width));
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(bitmap.width * scale));
          canvas.height = Math.max(1, Math.round(cropHeight * scale));
          var context = canvas.getContext('2d');
          if (!context) {
            if (bitmap.close) bitmap.close();
            return { text: fullText, confidence: fullData.confidence || 0 };
          }
          context.filter = 'grayscale(1) invert(1) contrast(1.35)';
          context.drawImage(bitmap, 0, 0, bitmap.width, cropHeight,
            0, 0, canvas.width, canvas.height);
          if (bitmap.close) bitmap.close();
          return worker.recognize(canvas, { tessedit_pageseg_mode: 11 }).then(function (headerResult) {
            var headerData = headerResult && headerResult.data ? headerResult.data : {};
            var headerText = headerData.text || '';
            return {
              text: fullText + (headerText ? '\n' + headerText : ''),
              fullText: fullText,
              headerText: headerText,
              confidence: fullData.confidence || 0
            };
          }).catch(function () {
            return { text: fullText, confidence: fullData.confidence || 0 };
          });
        }).catch(function () {
          return { text: fullText, confidence: fullData.confidence || 0 };
        });
      });
    }).then(function (result) {
      return {
        text: result.text || '',
        confidence: result.confidence || 0,
        draft: parse(result.fullText || result.text || '', result.confidence || 0, result.headerText)
      };
    });
  }
  window.FTA_SNAPLOG_OCR = {
    recognize: recognize,
    parse: parse,
    requestDownloadConsent: requestDownloadConsent,
    releaseWorker: releaseWorker
  };
})();