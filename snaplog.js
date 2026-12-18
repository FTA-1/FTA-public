/* FTA SnapLog v1 — private local screenshot intake and preview.
 * No image is uploaded or transmitted in this phase.
 * OCR is deliberately not simulated; server-side extraction is a later phase.
 */
(function () {
  'use strict';

  var selected = [];
  var modal = null;
  var ocrDrafts = [];
  var ocrBusy = false;
  var ocrRunId = 0;
  var MAX_FILES = 8;
  var MAX_BYTES = 8 * 1024 * 1024;
  var ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === 'style') node.style.cssText = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function clearSelection() {
    selected.forEach(function (item) {
      if (item.url) URL.revokeObjectURL(item.url);
    });
    selected = [];
  }

  function close() {
    ocrRunId++;
    ocrBusy = false;
    if (window.FTA_SNAPLOG_OCR && typeof window.FTA_SNAPLOG_OCR.releaseWorker === 'function') {
      window.FTA_SNAPLOG_OCR.releaseWorker();
    }
    clearSelection();
    if (modal) modal.remove();
    modal = null;
  }

  function renderFiles(list) {
    var grid = modal.querySelector('#snaplog-preview-grid');
    var count = modal.querySelector('#snaplog-count');
    grid.textContent = '';
    selected.forEach(function (item, index) {
      var card = el('div', {
        style: 'border:1px solid #334155;border-radius:10px;padding:8px;min-width:0'
      });
      var img = el('img', {
        src: item.url,
        alt: 'Selected trade screenshot ' + (index + 1),
        style: 'display:block;width:100%;height:150px;object-fit:contain;background:#080d14;border-radius:6px'
      });
      var meta = el('div', {
        style: 'font-size:12px;color:#cbd5e1;margin-top:7px;overflow-wrap:anywhere'
      }, item.file.name + ' · ' + (item.file.size / 1024 / 1024).toFixed(2) + ' MB');
      var remove = el('button', {
        type: 'button',
        style: 'margin-top:7px;width:100%;padding:7px;border:1px solid #64748b;border-radius:7px;background:#172033;color:#fff'
      }, 'Remove');
      remove.disabled = ocrBusy;
      remove.addEventListener('click', function () {
        URL.revokeObjectURL(item.url);
        selected.splice(index, 1);
        renderFiles();
      });
      card.appendChild(img);
      card.appendChild(meta);
      card.appendChild(remove);
      grid.appendChild(card);
    });
    count.textContent = selected.length + ' screenshot(s) selected';
    var runButton = modal.querySelector('#snaplog-ocr-run');
    if (runButton) runButton.disabled = !selected.length || ocrBusy;
  }

  function addFiles(files) {
    if (ocrBusy) { window.alert('Wait for the current OCR batch to finish before changing screenshots.'); return; }
    var incoming = Array.prototype.slice.call(files || []);
    var errors = [];
    incoming.forEach(function (file) {
      if (selected.length >= MAX_FILES) {
        errors.push('Maximum ' + MAX_FILES + ' screenshots per batch.');
        return;
      }
      if (ALLOWED.indexOf(file.type) === -1) {
        errors.push(file.name + ': use JPG, PNG or WEBP.');
        return;
      }
      if (file.size > MAX_BYTES) {
        errors.push(file.name + ': maximum size is 8 MB per image.');
        return;
      }
      selected.push({ file: file, url: URL.createObjectURL(file) });
    });
    renderFiles();
    if (errors.length) window.alert(errors.join('\n'));
  }

  function buildModal() {
    modal = el('div', {
      id: 'fta-snaplog-modal',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'snaplog-title',
      style: 'position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.88);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:18px 10px'
    });
    var panel = el('section', {
      style: 'width:100%;max-width:620px;margin:auto;background:#101a26;color:#e5edf7;border:1px solid #334155;border-radius:14px;padding:16px;font-family:Roboto,Arial,sans-serif'
    });
    var title = el('h2', { id: 'snaplog-title', style: 'margin:0 0 8px;font-size:21px;color:#fff' }, '📸 FTA SnapLog');
    var intro = el('p', { style: 'font-size:14px;line-height:1.5;color:#cbd5e1;margin:0 0 12px' },
      'Select closed-trade screenshots from any broker or trading platform. Multiple images can be selected in one batch.');
    var privacy = el('div', {
      style: 'padding:10px;border:1px solid #2f855a;background:#102a22;border-radius:8px;color:#b7f7d0;font-size:13px;line-height:1.45;margin-bottom:12px'
    }, 'Privacy: OCR runs on this device using FTA-hosted, open-source files. Before the first OCR download, SnapLog asks permission and discloses that up to about 9 MB may be downloaded (less if files are already cached). Files are cached for offline reuse. Your screenshots and extracted text are not uploaded or sent to an AI service.');
    var picker = el('input', {
      id: 'snaplog-file-input',
      type: 'file',
      accept: 'image/jpeg,image/png,image/webp',
      multiple: 'multiple',
      style: 'display:none'
    });
    var choose = el('button', {
      type: 'button',
      style: 'width:100%;padding:12px;border:0;border-radius:9px;background:#2563eb;color:white;font-weight:700;font-size:15px'
    }, '＋ Choose trade screenshots');
    choose.addEventListener('click', function () { picker.click(); });
    picker.addEventListener('change', function () {
      addFiles(picker.files);
      picker.value = '';
    });
    var count = el('p', { id: 'snaplog-count', style: 'font-size:13px;color:#94a3b8;margin:12px 0 8px' }, '0 screenshots selected');
    var grid = el('div', {
      id: 'snaplog-preview-grid',
      style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:9px;margin-bottom:14px'
    });
    var runOCR = el('button', {
      id: 'snaplog-ocr-run', type: 'button', disabled: true,
      style: 'width:100%;padding:12px;margin:12px 0;border:0;border-radius:9px;background:#16845b;color:white;font-weight:700;font-size:15px'
    }, '🔎 Read screenshots on this device');
    runOCR.addEventListener('click', runLocalOCR);
    var ocrStatus = el('p', { id: 'snaplog-ocr-status', style: 'font-size:13px;line-height:1.5;color:#93c5fd;margin:6px 0 10px' }, 'Choose one or more closed-trade screenshots, then start local OCR.');
    var draftArea = el('div', { id: 'snaplog-drafts', style: 'display:grid;gap:12px;margin:10px 0' });
    var note = el('p', { style: 'font-size:13px;line-height:1.5;color:#cbd5e1' },
      'Every result is an editable draft. Check every value against the screenshot. Missing or unreadable fields stay blank. Selecting Use draft opens the existing journal form; you must still review and press Save Trade yourself.');
    var closeBtn = el('button', {
      type: 'button',
      style: 'width:100%;padding:11px;border:1px solid #64748b;border-radius:9px;background:#172033;color:#fff;font-weight:700'
    }, 'Close');
    closeBtn.addEventListener('click', close);
    panel.appendChild(title);
    panel.appendChild(intro);
    panel.appendChild(privacy);
    panel.appendChild(picker);
    panel.appendChild(choose);
    panel.appendChild(count);
    panel.appendChild(grid);
    panel.appendChild(runOCR);
    panel.appendChild(ocrStatus);
    panel.appendChild(draftArea);
    panel.appendChild(note);
    panel.appendChild(closeBtn);
    modal.appendChild(panel);
    modal.addEventListener('click', function (event) {
      if (event.target === modal) close();
    });
    document.body.appendChild(modal);
    renderFiles();
  }


  function status(message) {
    if (!modal) return;
    var node = modal.querySelector('#snaplog-ocr-status');
    if (node) node.textContent = message;
  }

  function renderDrafts() {
    if (!modal) return;
    var host = modal.querySelector('#snaplog-drafts');
    if (!host) return;
    host.textContent = '';
    ocrDrafts.forEach(function (entry, index) {
      var d = entry.draft;
      var card = el('section', {
        style: 'border:1px solid #475569;border-radius:10px;padding:12px;background:#172033;min-width:0'
      });
      card.appendChild(el('h3', { style: 'font-size:15px;margin:0 0 5px;color:#fff' },
        'Draft ' + (index + 1) + ' · ' + entry.name));
      card.appendChild(el('p', { style: 'font-size:12px;color:#93c5fd;margin:0 0 9px' },
        'OCR confidence: ' + Math.round(d.confidence) + '%. This is an overall OCR score, not proof that each field is correct. P/L currency detected: ' + (d.plCurrency || 'not identified') + '.'));
      if (d.confidence < 70) {
        card.appendChild(el('p', { style: 'font-size:12px;color:#fbbf24;margin:0 0 9px' },
          'Low overall OCR confidence. Compare every extracted value with the screenshot.'));
      }
      if (Array.isArray(d.reviewFlags) && d.reviewFlags.length) {
        d.reviewFlags.forEach(function (flag) {
          card.appendChild(el('p', { style: 'font-size:12px;color:#fbbf24;margin:0 0 9px' }, 'Review required: ' + flag));
        });
      }
      if (d.missing.length) {
        card.appendChild(el('p', { style: 'font-size:12px;color:#fbbf24;margin:0 0 9px' },
          'Needs review — blank or unreadable: ' + d.missing.join(', ')));
      }
      var fields = [
        ['ref','Ticket / deal reference','text'], ['pair','Symbol exactly as shown','text'],
        ['dir','Direction BUY / SELL','text'], ['lots','Volume / lots','number'],
        ['open','Open price','number'], ['close','Close price','number'],
        ['ot','Open time (as displayed; no timezone conversion)','datetime-local'], ['ct','Close time (as displayed; no timezone conversion)','datetime-local'],
        ['tp','Take profit','number'], ['sl','Stop loss','number'],
        ['closedBy','Closed by: TP / SL / MANUAL','text'], ['pl','Profit / loss (as displayed)','text'],
        ['swap','Swap','number'], ['comm','Commission','number'], ['tf','Timeframe (leave blank if absent)','text']
      ];
      fields.forEach(function (field) {
        var wrap = el('label', { style: 'display:block;font-size:12px;color:#cbd5e1;margin:7px 0' });
        wrap.appendChild(document.createTextNode(field[1]));
        var input = el('input', {
          type: field[2], value: d[field[0]] || '',
          'data-field': field[0],
          style: 'display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #475569;border-radius:7px;background:#0e1622;color:#fff;font-size:14px'
        });
        if (field[2] === 'number') input.setAttribute('inputmode', 'decimal');
        if (field[0] === 'pl') {
          input.setAttribute('inputmode', 'text');
          input.setAttribute('autocomplete', 'off');
          input.setAttribute('spellcheck', 'false');
        }
        if (field[2] === 'datetime-local') input.setAttribute('step', '1');
        input.addEventListener('input', function () {
          d[field[0]] = input.value;
          d.missing = fields.map(function (f) { return f[0]; }).filter(function (key) {
            return ['ref','pair','dir','lots','open','close','ot','ct','tp','sl','closedBy','pl'].indexOf(key) >= 0 && !d[key];
          });
        });
        wrap.appendChild(input);
        card.appendChild(wrap);
      });
      var raw = el('details', { style: 'margin:10px 0;font-size:12px;color:#cbd5e1' });
      raw.appendChild(el('summary', {}, 'View raw OCR text'));
      raw.appendChild(el('pre', { style: 'white-space:pre-wrap;overflow-wrap:anywhere;background:#0b1220;padding:8px;border-radius:6px;margin-top:6px' }, d.rawText));
      card.appendChild(raw);
      var use = el('button', {
        type: 'button',
        style: 'width:100%;padding:11px;margin-top:8px;border:0;border-radius:8px;background:#2563eb;color:#fff;font-weight:700'
      }, 'Use this draft in journal form');
      use.addEventListener('click', function () { applyDraft(d); });
      card.appendChild(use);
      host.appendChild(card);
    });
  }

  function runLocalOCR() {
    if (ocrBusy || !selected.length) return;
    if (!window.FTA_SNAPLOG_OCR || typeof window.FTA_SNAPLOG_OCR.recognize !== 'function') {
      status('OCR engine is unavailable. Refresh the app while online and try again.');
      return;
    }
    if (typeof window.FTA_SNAPLOG_OCR.requestDownloadConsent !== 'function') {
      status('OCR download consent is unavailable. Refresh the app and try again.');
      return;
    }
    if (!window.FTA_SNAPLOG_OCR.requestDownloadConsent()) {
      status('OCR cancelled. No OCR files were downloaded. You can try again whenever you are ready.');
      return;
    }
    ocrBusy = true;
    var thisRun = ++ocrRunId;
    ocrDrafts = [];
    renderDrafts();
    var button = modal.querySelector('#snaplog-ocr-run');
    if (button) { button.disabled = true; button.textContent = 'Preparing local OCR…'; }
    status('Loading the local OCR engine and English language model. First use may take a little while on mobile data.');
    var queue = selected.slice();
    var chain = Promise.resolve();
    queue.forEach(function (item, index) {
      chain = chain.then(function () {
        if (!modal || thisRun !== ocrRunId) return;
        status('Reading screenshot ' + (index + 1) + ' of ' + queue.length + '…');
        return window.FTA_SNAPLOG_OCR.recognize(item.file, function (message) {
          if (!modal || thisRun !== ocrRunId) return;
          var label = message.status || 'Processing';
          if (typeof message.progress === 'number') label += ' ' + Math.round(message.progress * 100) + '%';
          status('Screenshot ' + (index + 1) + ' of ' + queue.length + ': ' + label);
        }).then(function (result) {
          if (!modal || thisRun !== ocrRunId) return;
          ocrDrafts.push({ name: item.file.name, draft: result.draft });
          renderDrafts();
        }).catch(function (error) {
          if (modal && thisRun === ocrRunId) status('Could not read ' + item.file.name + ': ' + (error.message || 'OCR error') + '. Other screenshots will still be attempted.');
        });
      });
    });
    chain.then(function () {
      if (thisRun !== ocrRunId) return;
      ocrBusy = false;
      if (!modal) return;
      renderFiles();
      if (button) { button.disabled = !selected.length; button.textContent = '↻ Read screenshots again'; }
      status(ocrDrafts.length + ' screenshot(s) processed locally. Review every field before using a draft.');
    }).catch(function (error) {
      if (thisRun !== ocrRunId) return;
      ocrBusy = false;
      if (modal) status('OCR stopped: ' + (error.message || 'unknown error'));
      renderFiles();
      if (button) { button.disabled = !selected.length; button.textContent = 'Try local OCR again'; }
    });
  }

  function applyDraft(d) {
    var required = ['pair','dir','lots','open','close','ot','ct','tp','sl','closedBy','pl'];
    var missing = required.filter(function (key) { return !String(d[key] || '').trim(); });
    if (missing.length) {
      window.alert('This draft is missing required fields: ' + missing.join(', ') + '. Fill them in from the screenshot before continuing.');
      return;
    }
    if (d.plCurrency && d.plCurrency !== 'USD') {
      window.alert('This journal currently records P/L in USD, but OCR detected ' + d.plCurrency + '. SnapLog will not silently convert or relabel it. Do not transfer this draft until the journal supports that account currency.');
      return;
    }
    if (!d.plCurrency && !window.confirm('The screenshot currency was not clearly identified. The existing journal field is USD. Confirm that this trade P/L is in USD before continuing.')) return;
    if (!/^(BUY|SELL)$/i.test(d.dir)) {
      window.alert('Direction must be BUY or SELL.');
      return;
    }
    if (typeof S !== 'undefined' && Array.isArray(S.trades)) {
      var ref = String(d.ref || '').trim().toLowerCase();
      if (ref) {
        var duplicate = S.trades.some(function (trade) {
          var data = typeof latest === 'function' ? latest(trade) : (trade.data || {});
          return String(data.ref || '').trim().toLowerCase() === ref;
        });
        if (duplicate) {
          window.alert('A journal trade already uses reference ' + d.ref + '. SnapLog stopped this import to avoid a duplicate.');
          return;
        }
      } else {
        var possible = S.trades.some(function (trade) {
          var data = typeof latest === 'function' ? latest(trade) : (trade.data || {});
          return String(data.pair || '').toUpperCase() === String(d.pair).toUpperCase() &&
            String(data.dir || '').toUpperCase() === String(d.dir).toUpperCase() &&
            String(data.lots || '') === String(d.lots) &&
            String(data.open || '') === String(d.open) &&
            String(data.close || '') === String(d.close) &&
            String(data.ot || '') === String(d.ot) && String(data.ct || '') === String(d.ct);
        });
        if (possible && !window.confirm('Possible duplicate: a similar journal trade exists, but this screenshot has no stable ticket/deal reference. Continue to the journal form anyway?')) return;
      }
    }
    if (typeof window.openForm !== 'function') {
      window.alert('The journal form is not available. No trade was saved.');
      return;
    }
    window.openForm();
    window.FTA_SNAPLOG_PRESERVE_PL = true;
    var map = { f_ref:'ref', f_pair:'pair', f_lots:'lots', f_open:'open', f_close:'close',
      f_ot:'ot', f_ct:'ct', f_tp:'tp', f_sl:'sl', f_pl:'pl', f_swap:'swap', f_comm:'comm', f_tf:'tf' };
    Object.keys(map).forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.value = d[map[id]] || '';
    });
    var cb = document.getElementById('f_cb');
    if (cb) cb.value = d.closedBy === 'SL' ? 'SL' : (d.closedBy === 'TP' ? 'TP' : 'MANUAL');
    if (typeof window.setDir === 'function') window.setDir(String(d.dir).toUpperCase());
    if (typeof window.validate === 'function') window.validate();
    close();
    window.alert('Draft transferred to the journal form. Check every field. If the screenshot had no ticket/deal reference, enter your own journal reference manually. Confirm dates and account currency. Nothing has been saved yet.');
  }

  /* Preserve broker-reported P/L for OCR drafts; ordinary manual forms retain existing calculation. */
  if (typeof window.openForm === 'function') {
    var originalOpenForm = window.openForm;
    window.openForm = function (id) {
      window.FTA_SNAPLOG_PRESERVE_PL = false;
      return originalOpenForm.apply(this, arguments);
    };
  }
  if (typeof window.validate === 'function') {
    var originalValidate = window.validate;
    window.validate = function () {
      var plNode = document.getElementById('f_pl');
      var originalPL = plNode ? plNode.value : '';
      var result = originalValidate.apply(this, arguments);
      if (window.FTA_SNAPLOG_PRESERVE_PL && plNode) plNode.value = originalPL;
      return result;
    };
  }

  window.snapLogOpen = function () {
    if (modal) return;
    buildModal();
  };

  window.snapLogClose = close;
})();
