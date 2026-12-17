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
    var s = clean(value);
    var m = s.match(/(\d{4})[./-](\d{1,2})[./-](\d{1,2})[ T,]+(\d{1,2}):(\d{2})(?::\d{2})?/);
    if (m) return m[1] + '-' + String(m[2]).padStart(2, '0') + '-' +
      String(m[3]).padStart(2, '0') + 'T' + String(m[4]).padStart(2, '0') + ':' + m[5];
    m = s.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{4})[ ,T]+(\d{1,2}):(\d{2})(?::\d{2})?/);
    if (m) return m[3] + '-' + String(m[2]).padStart(2, '0') + '-' +
      String(m[1]).padStart(2, '0') + 'T' + String(m[4]).padStart(2, '0') + ':' + m[5];
    var months = {jan:'01',feb:'02',mar:'03',apr:'04',may:'05',jun:'06',jul:'07',aug:'08',sep:'09',oct:'10',nov:'11',dec:'12'};
    m = s.match(/(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})[ ,T]+(\d{1,2}):(\d{2})(?::\d{2})?/i);
    if (m) return m[3] + '-' + months[m[2].slice(0, 3).toLowerCase()] + '-' +
      String(m[1]).padStart(2, '0') + 'T' + String(m[4]).padStart(2, '0') + ':' + m[5];
    m = s.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2}),?\s+(\d{4})[ ,T]+(\d{1,2}):(\d{2})(?::\d{2})?/i);
    if (m) return m[3] + '-' + months[m[1].slice(0, 3).toLowerCase()] + '-' +
      String(m[2]).padStart(2, '0') + 'T' + String(m[4]).padStart(2, '0') + ':' + m[5];
    return '';
  }

  function parse(text, confidence) {
    var lines = linesOf(text);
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
    var taggedSummaryLines = lines.filter(function (line) {
      return symbolTokenPattern.test(line) &&
        (/@|^\s*F{1,2}\s+/i.test(line) || /\bTP\b|\bSL\b/i.test(line) ||
          /[+-]\s*[0-9][0-9.,]*\s*(?:USD|EUR|GBP|ZAR|AUD|CAD|CHF|JPY|NZD)\b/i.test(line));
    });
    var taggedSummary = taggedSummaryLines.length === 1 ? taggedSummaryLines[0] : '';
    if (!raw.pair && taggedSummary) {
      var symbolMatch = taggedSummary.match(symbolTokenPattern);
      if (symbolMatch) raw.pair = symbolMatch[1];
    }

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
    /* Prefer signed P/L on the same tagged summary row as the symbol.
       Overlapping screenshots can contain unrelated amounts; never grab the
       first currency amount from an unrelated row. */
    var signedMoneyPattern = /[+-]\s*[$€£R]?\s*[0-9][0-9.,]*\s*(?:USD|EUR|GBP|ZAR|AUD|CAD|CHF|JPY|NZD)\b/i;
    if (taggedSummary) {
      var summaryPLMatch = taggedSummary.match(signedMoneyPattern);
      if (summaryPLMatch) raw.pl = summaryPLMatch[0];
    }
    if (!raw.pl) {
      /* Broker P/L can wrap onto another OCR line. Accept it only when exactly
         one signed currency amount exists outside swap/commission lines. */
      var plCandidates = lines.filter(function (line) {
        return !/^\s*(?:swap|commission|comm)\b/i.test(line) && signedMoneyPattern.test(line);
      });
      if (plCandidates.length === 1) raw.pl = plCandidates[0];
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
          return { text: fullText, confidence: fullData.confidence || 0 };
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
        draft: parse(result.text || '', result.confidence || 0)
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