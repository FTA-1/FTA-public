/* FTA SnapLog OCR engine v1 — local-only Tesseract.js 7.0.0.
 * Parser regression coverage lives in tests/snaplog-ocr.test.cjs.
 * Images and OCR text remain in this browser. No network API or AI service is called.
 */
(function () {
  'use strict';
  var workerPromise = null;
  var progressCallback = null;

  function asset(path) {
    return new URL(path, document.baseURI).toString();
  }

  function getWorker(onProgress) {
    progressCallback = typeof onProgress === 'function' ? onProgress : null;
    if (!window.Tesseract || typeof window.Tesseract.createWorker !== 'function') {
      return Promise.reject(new Error('Local OCR runtime did not load. Refresh while online and try again.'));
    }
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
    var comma = s.lastIndexOf(','), dot = s.lastIndexOf('.');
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
    if (m) return m[3] + '-' + months[m[2].slice(0,3).toLowerCase()] + '-' +
      String(m[1]).padStart(2, '0') + 'T' + String(m[4]).padStart(2, '0') + ':' + m[5];
    m = s.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2}),?\s+(\d{4})[ ,T]+(\d{1,2}):(\d{2})(?::\d{2})?/i);
    if (m) return m[3] + '-' + months[m[1].slice(0,3).toLowerCase()] + '-' +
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
    var draft = {
      ref: raw.ref.replace(/[^\w#-]/g, ''),
      pair: clean(raw.pair).toUpperCase(),
      dir: /\bSELL\b/i.test(raw.dir) ? 'SELL' : (/\bBUY\b/i.test(raw.dir) ? 'BUY' : ''),
      lots: numberValue(raw.lots),
      open: numberValue(raw.open),
      close: numberValue(raw.close),
      ot: dateValue(raw.ot),
      ct: dateValue(raw.ct),
      closedBy: /\bSL\b|STOP\s*LOSS/i.test(raw.closedBy) ? 'SL' :
        (/\bTP\b|TAKE\s*PROFIT/i.test(raw.closedBy) ? 'TP' :
          (/\bMANUAL\b/i.test(raw.closedBy) ? 'MANUAL' : '')),
      tp: numberValue(raw.tp),
      sl: numberValue(raw.sl),
      pl: numberValue(raw.pl),
      plCurrency: ((raw.pl.match(/\b(USD|ZAR|EUR|GBP|AUD|CAD|CHF|JPY)\b/i) || [])[1] || '').toUpperCase(),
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

  function recognize(file, onProgress) {
    return getWorker(onProgress).then(function (worker) {
      return worker.recognize(file);
    }).then(function (result) {
      var data = result && result.data ? result.data : {};
      return { text: data.text || '', confidence: data.confidence || 0,
        draft: parse(data.text || '', data.confidence || 0) };
    });
  }

  window.FTA_SNAPLOG_OCR = { recognize: recognize, parse: parse };
})();, 'i');
    var labelOnly = new RegExp('^\\s*(?:' + labels.join('|') + ')\\s*[:：=]?\\s*
    return '';
  }

  function numberValue(value) {
    if (!value) return '';
    var match = String(value).replace(/,/g, '').match(/[+-]?\d+(?:\.\d+)?/);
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
    if (m) return m[3] + '-' + months[m[2].slice(0,3).toLowerCase()] + '-' +
      String(m[1]).padStart(2, '0') + 'T' + String(m[4]).padStart(2, '0') + ':' + m[5];
    m = s.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2}),?\s+(\d{4})[ ,T]+(\d{1,2}):(\d{2})(?::\d{2})?/i);
    if (m) return m[3] + '-' + months[m[1].slice(0,3).toLowerCase()] + '-' +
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
    var draft = {
      ref: raw.ref.replace(/[^\w#-]/g, ''),
      pair: clean(raw.pair).toUpperCase(),
      dir: /\bSELL\b/i.test(raw.dir) ? 'SELL' : (/\bBUY\b/i.test(raw.dir) ? 'BUY' : ''),
      lots: numberValue(raw.lots),
      open: numberValue(raw.open),
      close: numberValue(raw.close),
      ot: dateValue(raw.ot),
      ct: dateValue(raw.ct),
      closedBy: /\bSL\b|STOP\s*LOSS/i.test(raw.closedBy) ? 'SL' :
        (/\bTP\b|TAKE\s*PROFIT/i.test(raw.closedBy) ? 'TP' :
          (/\bMANUAL\b/i.test(raw.closedBy) ? 'MANUAL' : '')),
      tp: numberValue(raw.tp),
      sl: numberValue(raw.sl),
      pl: numberValue(raw.pl),
      plCurrency: ((raw.pl.match(/\b(USD|ZAR|EUR|GBP|AUD|CAD|CHF|JPY)\b/i) || [])[1] || '').toUpperCase(),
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

  function recognize(file, onProgress) {
    return getWorker(onProgress).then(function (worker) {
      return worker.recognize(file);
    }).then(function (result) {
      var data = result && result.data ? result.data : {};
      return { text: data.text || '', confidence: data.confidence || 0,
        draft: parse(data.text || '', data.confidence || 0) };
    });
  }

  window.FTA_SNAPLOG_OCR = { recognize: recognize, parse: parse };
})();, 'i');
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
    var match = String(value).replace(/,/g, '').match(/[+-]?\d+(?:\.\d+)?/);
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
    if (m) return m[3] + '-' + months[m[2].slice(0,3).toLowerCase()] + '-' +
      String(m[1]).padStart(2, '0') + 'T' + String(m[4]).padStart(2, '0') + ':' + m[5];
    m = s.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2}),?\s+(\d{4})[ ,T]+(\d{1,2}):(\d{2})(?::\d{2})?/i);
    if (m) return m[3] + '-' + months[m[1].slice(0,3).toLowerCase()] + '-' +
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
    var draft = {
      ref: raw.ref.replace(/[^\w#-]/g, ''),
      pair: clean(raw.pair).toUpperCase(),
      dir: /\bSELL\b/i.test(raw.dir) ? 'SELL' : (/\bBUY\b/i.test(raw.dir) ? 'BUY' : ''),
      lots: numberValue(raw.lots),
      open: numberValue(raw.open),
      close: numberValue(raw.close),
      ot: dateValue(raw.ot),
      ct: dateValue(raw.ct),
      closedBy: /\bSL\b|STOP\s*LOSS/i.test(raw.closedBy) ? 'SL' :
        (/\bTP\b|TAKE\s*PROFIT/i.test(raw.closedBy) ? 'TP' :
          (/\bMANUAL\b/i.test(raw.closedBy) ? 'MANUAL' : '')),
      tp: numberValue(raw.tp),
      sl: numberValue(raw.sl),
      pl: numberValue(raw.pl),
      plCurrency: ((raw.pl.match(/\b(USD|ZAR|EUR|GBP|AUD|CAD|CHF|JPY)\b/i) || [])[1] || '').toUpperCase(),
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

  function recognize(file, onProgress) {
    return getWorker(onProgress).then(function (worker) {
      return worker.recognize(file);
    }).then(function (result) {
      var data = result && result.data ? result.data : {};
      return { text: data.text || '', confidence: data.confidence || 0,
        draft: parse(data.text || '', data.confidence || 0) };
    });
  }

  window.FTA_SNAPLOG_OCR = { recognize: recognize, parse: parse };
})();