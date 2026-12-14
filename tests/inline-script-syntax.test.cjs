const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const pages = [
  'index.html',
  'btcusd_dashboard.html',
  'xauusd_dashboard.html',
  'ipalm_btc_v2.html'
];

test('all inline JavaScript in the production app and market dashboards parses', () => {
  for (const page of pages) {
    const html = fs.readFileSync(page, 'utf8');
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    let checked = 0;
    scripts.forEach((match, index) => {
      const attrs = match[1] || '';
      if (/\bsrc\s*=/.test(attrs)) return;
      const type = (attrs.match(/\btype\s*=\s*["']([^"']+)["']/i) || [])[1] || 'text/javascript';
      if (!/(java|ecma)script/i.test(type)) return;
      const source = match[2].trim();
      if (!source) return;
      assert.doesNotThrow(
        () => new vm.Script(source, { filename: page + ' inline script ' + (index + 1) }),
        page + ' inline script ' + (index + 1) + ' must parse'
      );
      checked++;
    });
    assert.ok(checked > 0, page + ' should contain inline JavaScript to validate');
  }
});
