/* FTA SnapLog v1 — private local screenshot intake and preview.
 * No image is uploaded or transmitted in this phase.
 * OCR is deliberately not simulated; server-side extraction is a later phase.
 */
(function () {
  'use strict';

  var selected = [];
  var modal = null;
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
  }

  function addFiles(files) {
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
      style: 'padding:10px;border:1px solid #b7791f;background:#332713;border-radius:8px;color:#ffe2a8;font-size:13px;line-height:1.45;margin-bottom:12px'
    }, 'Privacy: this first stage previews images on this device only. Nothing is uploaded or sent to an AI service. Screenshot reading is not active yet.');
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
    var note = el('p', { style: 'font-size:13px;line-height:1.5;color:#cbd5e1' },
      'Next stage: secure screenshot extraction, confidence flags, editable trade review, duplicate checks and explicit confirmation before journal entry. No guessed fields will be saved.');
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
    panel.appendChild(note);
    panel.appendChild(closeBtn);
    modal.appendChild(panel);
    modal.addEventListener('click', function (event) {
      if (event.target === modal) close();
    });
    document.body.appendChild(modal);
    renderFiles();
  }

  window.snapLogOpen = function () {
    if (modal) return;
    buildModal();
  };

  window.snapLogClose = close;
})();
