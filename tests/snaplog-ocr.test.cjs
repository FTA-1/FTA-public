const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('snaplog-ocr.js', 'utf8');
const sandbox = { window: {}, document: { baseURI: 'https://example.test/FTA-public/' }, URL, Promise };
vm.runInNewContext(source, sandbox);

test('parses the supplied Exness-style closed trade without changing the symbol', () => {
  const text = [
    'Ticket 646004955',
    'Symbol BTC',
    'Type Buy',
    'Volume 0.05',
    'Open price 46893.79',
    'Close price 46753.71',
    'Open time 8 Dec 2026 04:52:44',
    'Close time 8 Dec 2026 05:00:13',
    'Closed by Stop Loss',
    'SL 46753.71',
    'TP 47193.71',
    'Profit -7.00 USD',
    'Swap 0.00 USD',
    'Commission 0.00 USD'
  ].join('\n');

  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(text, 94);
  assert.equal(draft.ref, '646004955');
  assert.equal(draft.pair, 'BTC');
  assert.equal(draft.dir, 'BUY');
  assert.equal(draft.lots, '0.05');
  assert.equal(draft.open, '46893.79');
  assert.equal(draft.close, '46753.71');
  assert.equal(draft.ot, '2026-12-08T04:52:44');
  assert.equal(draft.ct, '2026-12-08T05:00:13');
  assert.equal(draft.closedBy, 'SL');
  assert.equal(draft.sl, '46753.71');
  assert.equal(draft.tp, '47193.71');
  assert.equal(draft.pl, '-7.00');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.timeSecondsPresent, true);
  assert.deepEqual(Array.from(draft.missing), []);
});

test('leaves unrecognised fields blank instead of inventing values', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse('Symbol BTC\nType Buy', 51);
  assert.equal(draft.pair, 'BTC');
  assert.equal(draft.dir, 'BUY');
  assert.equal(draft.ref, '');
  assert.equal(draft.open, '');
  assert.equal(draft.pl, '');
  assert.ok(draft.missing.includes('ref'));
  assert.ok(draft.missing.includes('open'));
});


test('preserves broker symbol suffixes and detects non-USD P/L currency', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(
    'Symbol BTCm\nType Sell\nProfit +12.50 ZAR', 88
  );
  assert.equal(draft.pair, 'BTCm');
  assert.equal(draft.dir, 'SELL');
  assert.equal(draft.pl, '12.50');
  assert.equal(draft.plCurrency, 'ZAR');
});


test('reads values placed on the line below their labels', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(
    'Symbol\nBTC\nType\nSell\nProfit\n-4.25 USD\nStop loss\n101.50', 82
  );
  assert.equal(draft.pair, 'BTC');
  assert.equal(draft.dir, 'SELL');
  assert.equal(draft.pl, '-4.25');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.sl, '101.50');
});


test('normalises comma-decimal values without losing the negative sign', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(
    'Symbol EURUSD\nType Buy\nProfit -1.234,56 EUR', 90
  );
  assert.equal(draft.pl, '-1234.56');
  assert.equal(draft.plCurrency, 'EUR');
});

test('extracts ticket, direction, volume and signed P/L from an unlabeled broker summary row', () => {
  const text = [
    '00:24 HBG #',
    '#646004955',
    '@ src te x -7.00 USD',
    'Buy 0.05 at 46893.79 46753.71',
    'Open Price 46893.79',
    'Close Price 46753.71',
    'Open time 8 Dec 2026 04:52:44',
    'Close time 8 Dec 2026 05:00:13',
    'Closed by Stop Loss)',
    'Swap 0.00 USD',
    'Commission 0.00 USD',
    'Stop Loss 46,753.71',
    'Take Profit 47,193.71'
  ].join('\n');

  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(text, 86);
  assert.equal(draft.ref, '646004955');
  assert.equal(draft.pair, '');
  assert.equal(draft.dir, 'BUY');
  assert.equal(draft.lots, '0.05');
  assert.equal(draft.pl, '-7.00');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.open, '46893.79');
  assert.equal(draft.close, '46753.71');
  assert.equal(draft.ot, '2026-12-08T04:52:44');
  assert.equal(draft.ct, '2026-12-08T05:00:13');
  assert.equal(draft.closedBy, 'SL');
  assert.equal(draft.sl, '46753.71');
  assert.equal(draft.tp, '47193.71');
  assert.ok(draft.missing.includes('pair'));
});

test('preserves the exact case of a broker symbol', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse('Symbol BTCm', 90);
  assert.equal(draft.pair, 'BTCm');
});


test('keeps broker-reported P/L and never replaces it with a guessed price-move estimate', () => {
  const indexSource = fs.readFileSync('index.html', 'utf8');
  const start = indexSource.indexOf('function calcPL(){');
  const end = indexSource.indexOf('function setDir(d){', start);
  assert.ok(start >= 0 && end > start, 'journal P/L display functions must exist');
  const code = indexSource.slice(start, end);

  function run(pl, preserve) {
    const fields = {};
    ['f_ref','f_pair','f_lots','f_open','f_close','f_ot','f_ct','f_tp','f_sl','f_pl','f_reason'].forEach(id => {
      fields[id] = { value: id === 'f_pl' ? pl : ({
        f_ref: 'T1', f_pair: 'EURUSD', f_lots: '1',
        f_open: '1.1000', f_close: '1.1024',
        f_ot: '2026-12-15T09:00', f_ct: '2026-12-15T09:05',
        f_tp: '1.1100', f_sl: '1.0900', f_reason: ''
      }[id] || '') };
    });
    fields.f_calc = { textContent: '', style: {} };
    fields.fsave = { disabled: false };
    const sandbox = {
      window: { FTA_SNAPLOG_PRESERVE_PL: preserve },
      val: id => fields[id].value.trim(),
      $: id => fields[id],
      editId: null,
      Number,
      isFinite
    };
    vm.runInNewContext(code, sandbox);
    sandbox.validate();
    return fields;
  }

  const loss = run('-0.93', true);
  assert.equal(loss.f_pl.value, '-0.93');
  assert.match(loss.f_calc.textContent, /Broker-reported P\/L: -0\.93 USD/);

  const win = run('0.55', true);
  assert.equal(win.f_pl.value, '0.55');
  assert.match(win.f_calc.textContent, /Broker-reported P\/L: \+0\.55 USD/);

  const manual = run('', false);
  assert.equal(manual.f_pl.value, '');
  assert.match(manual.f_calc.textContent, /Price movement alone cannot verify realised P\/L/);
});


test('extracts XAU symbol, manual close reason and P/L from the broker summary row', () => {
  const text = [
    '#566804617',
    '@ XAU/USD247 TP sL +0.55 USD',
    'Sell 0.01 at 3873.428 3872.879',
    'Open Price 3873.428',
    'Close Price 3872.879',
    'Open time 14 Nov 2026 05:38:57',
    'Close time 14 Nov 2026 05:45:53',
    'Closed by ‘User',
    'Swap 0.00 USD',
    'Commission 0.00 USD',
    'Stop Loss 3,876.296',
    'Take Profit 3,867.268'
  ].join('\n');

  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(text, 91);
  assert.equal(draft.ref, '566804617');
  assert.equal(draft.pair, 'XAU/USD247');
  assert.equal(draft.dir, 'SELL');
  assert.equal(draft.lots, '0.01');
  assert.equal(draft.open, '3873.428');
  assert.equal(draft.close, '3872.879');
  assert.equal(draft.closedBy, 'MANUAL');
  assert.equal(draft.pl, '0.55');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.swap, '0.00');
  assert.equal(draft.comm, '0.00');
  assert.equal(draft.sl, '3876.296');
  assert.equal(draft.tp, '3867.268');
  assert.deepEqual(Array.from(draft.missing), []);
});

test('prefers the signed P/L on the matching broker summary row when another trade overlaps', () => {
  const text = [
    '#566804617',
    '@ XAU/USD247 TP sL +0.55 USD',
    'Sell 0.01 at 3873.428 3872.879',
    'Profit +240.00 USD',
    'Swap 0.00 USD',
    'Commission 0.00 USD'
  ].join('\n');

  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(text, 87);
  assert.equal(draft.pair, 'XAU/USD247');
  assert.equal(draft.pl, '0.55');
  assert.equal(draft.plCurrency, 'USD');
});

test('recognises symbol even when OCR omits TP/SL and reads wrapped broker P/L', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse([
    '#566804617',
    '@ XAU/USD247',
    '+0.55 USD',
    'Sell 0.01 at 3873.428 3872.879',
    'Closed by User'
  ].join('\n'), 89);
  assert.equal(draft.pair, 'XAU/USD247');
  assert.equal(draft.pl, '0.55');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.closedBy, 'MANUAL');
});

test('extracts broker P/L when OCR includes a currency symbol before the amount', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(
    '@ XAU/USD247 +$0.55 USD\nSell 0.01 at 3873.428 3872.879', 89
  );
  assert.equal(draft.pair, 'XAU/USD247');
  assert.equal(draft.pl, '0.55');
  assert.equal(draft.plCurrency, 'USD');
});

test('extracts XAU symbol, SELL side and volume when OCR reads @ as FF and SELL as Sel!', () => {
  const text = [
    '#566804024',
    'FF XAU/USD247 TP SL -0.93 USD',
    'Sel! 0.01 at 3872.891 3873.820',
    'Open Price 3872.891',
    'Close Price 3873.820',
    'Open time 14 Nov 2026 05:37:14',
    'Close time 14 Nov 2026 05:46:14',
    'Closed by (User)',
    'Swap 0.00 USD',
    'Commission 0.00 USD',
    'Stop Loss 3,877.759',
    'Take Profit 3,863.731'
  ].join('\n');

  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(text, 88);
  assert.equal(draft.ref, '566804024');
  assert.equal(draft.pair, 'XAU/USD247');
  assert.equal(draft.dir, 'SELL');
  assert.equal(draft.lots, '0.01');
  assert.equal(draft.open, '3872.891');
  assert.equal(draft.close, '3873.820');
  assert.equal(draft.pl, '-0.93');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.closedBy, 'MANUAL');
  assert.equal(draft.sl, '3877.759');
  assert.equal(draft.tp, '3863.731');
  assert.deepEqual(Array.from(draft.missing), []);
});

test('extracts standalone BTC from the isolated header OCR pass', () => {
  const text = [
    '#584729589',
    '@ sic si -5.41 USD',
    'Buy 0.05 at 63385.52 63277.30',
    'Open Price 63385.52',
    'Close Price 63277.30',
    'Open time 19 Nov 2026 17:16:13',
    'Close time 19 Nov 2026 17:19:12',
    'Closed by (Stop Loss',
    'Swap 0.00 USD',
    'Commission 0.00 USD',
    'Stop Loss 63,277.30',
    'Take Profit 63,617.30',
    'BTC TP SL -5.41 USD'
  ].join('\n');
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(text, 90);
  assert.equal(draft.ref, '584729589');
  assert.equal(draft.pair, 'BTC');
  assert.equal(draft.dir, 'BUY');
  assert.equal(draft.lots, '0.05');
  assert.equal(draft.open, '63385.52');
  assert.equal(draft.close, '63277.30');
  assert.equal(draft.pl, '-5.41');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.closedBy, 'SL');
  assert.equal(draft.sl, '63277.30');
  assert.equal(draft.tp, '63617.30');
  assert.deepEqual(Array.from(draft.missing), []);
});

test('preserves seconds and parses named-month broker timestamps', () => {
  const a = sandbox.window.FTA_SNAPLOG_OCR.parse('Open time 19 Nov 2026 17:16:13\nClose time Nov 19, 2026 5:19:12 PM', 90);
  assert.equal(a.ot, '2026-11-19T17:16:13');
  assert.equal(a.ct, '2026-11-19T17:19:12');
});
test('does not guess ambiguous numeric broker dates', () => {
  const a = sandbox.window.FTA_SNAPLOG_OCR.parse('Open time 11/12/2026 09:10:11', 90);
  assert.equal(a.ot, '');
  assert.ok(a.missing.includes('ot'));
});

test('flags conflicting positive and negative P/L OCR passes instead of choosing a sign', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse([
    '#584729589',
    '@ sic si -5.41 USD',
    '@ src si 5.41 USD',
    'Buy 0.05 at 63385.52 63277.30',
    'Open Price 63385.52',
    'Close Price 63277.30'
  ].join('\n'), 80);
  assert.equal(draft.pl, '');
  assert.ok(draft.reviewFlags.some(flag => /Multiple P\/L readings/.test(flag)));
});


test('collapses duplicate full-image and header OCR summary readings without blanking symbol or P/L', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse([
    '#566804024',
    'FF XAU/USD247 TP SL -0.93 USD',
    'Sel! 0.01 at 3872.891 3873.820',
    'FF XAU/USD247 TP SL -0.93 USD',
    'XAU/USD247 TP SL -0.93 USD'
  ].join('\n'), 88);
  assert.equal(draft.pair, 'XAU/USD247');
  assert.equal(draft.dir, 'SELL');
  assert.equal(draft.lots, '0.01');
  assert.equal(draft.pl, '-0.93');
  assert.equal(draft.plCurrency, 'USD');
  assert.deepEqual(Array.from(draft.reviewFlags), []);
});

test('keeps symbol but blanks P/L when duplicate OCR summary passes disagree on sign', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse([
    '#584729589',
    'BTC TP SL -5.41 USD',
    'BTC TP SL 5.41 USD',
    'Buy 0.05 at 63385.52 63277.30'
  ].join('\n'), 88);
  assert.equal(draft.pair, 'BTC');
  assert.equal(draft.pl, '');
  assert.ok(draft.reviewFlags.some(flag => flag.includes('Multiple P/L readings')));
});


test('uses full-image signed BTC P/L and corrects Exness BTC header OCR substitutions', () => {
  const full = [
    '#584729589',
    '@ sic si -5.41 USD',
    'Buy 0.05 at 63385.52 63277.30',
    'Open Price 63385.52',
    'Close Price 63277.30',
    'Open time 19 Nov 2026 17:16:13',
    'Close time 19 Nov 2026 17:19:12',
    'Closed by (Stop Loss',
    'Swap 0.00 USD',
    'Commission 0.00 USD',
    'Stop Loss 63,277.30',
    'Take Profit 63,617.30'
  ].join('\n');
  const header = [
    '#584729589',
    '@ src si 5.41 USD',
    'Buy 0.05 at 63385.52 63277.30'
  ].join('\n');
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(full, 88, header);
  assert.equal(draft.pair, 'BTC');
  assert.equal(draft.dir, 'BUY');
  assert.equal(draft.lots, '0.05');
  assert.equal(draft.pl, '-5.41');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.open, '63385.52');
  assert.equal(draft.close, '63277.30');
  assert.equal(draft.sl, '63277.30');
  assert.equal(draft.tp, '63617.30');
});

test('uses full-image signed XAU P/L when enlarged header OCR drops the minus sign', () => {
  const full = [
    '#584741542',
    '@ XAU/USD247 TP si -2.94 USD',
    'Buy 0.01 at 3698.598 3695.660',
    'Open Price 3698.598',
    'Close Price 3695.660',
    'Open time 19 Nov 2026 17:18:06',
    'Close time 19 Nov 2026 17:22:49',
    'Closed by (Stop Loss)',
    'Swap 0.00 USD',
    'Commission 0.00 USD',
    'Stop Loss 3,696.429',
    'Take Profit 3,725.198'
  ].join('\n');
  const header = [
    '#584741542',
    'CF XAU/USD247 TP SL 2.94 USD',
    'Buy 0.01 at 3698.598 3695.660'
  ].join('\n');
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse(full, 88, header);
  assert.equal(draft.pair, 'XAU/USD247');
  assert.equal(draft.pl, '-2.94');
  assert.equal(draft.plCurrency, 'USD');
  assert.equal(draft.dir, 'BUY');
  assert.equal(draft.lots, '0.01');
});

test('prefers one broker-summary symbol over a corrupted Symbol label', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse([
    'Ticket 623151159',
    'Symbol XAU/USD',
    'Type Buy',
    'Volume 0.01',
    '@ XAU/USD247 TP SL -1.00 USD',
    'Buy 0.01 at 3698.598 3697.598'
  ].join('\\n'), 84);
  assert.equal(draft.pair, 'XAU/USD247');
  assert.deepEqual(Array.from(draft.reviewFlags), []);
});

test('blanks the symbol and flags review when broker-summary symbols conflict', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse([
    'Ticket 623151159',
    'Symbol XAU/USD',
    '@ XAU/USD247 TP SL -1.00 USD',
    '@ BTC TP SL +2.00 USD'
  ].join('\\n'), 80);
  assert.equal(draft.pair, '');
  assert.ok(draft.missing.includes('pair'));
  assert.ok(draft.reviewFlags.some(flag => /Multiple symbol readings/.test(flag)));
});


test('recognises BTC when Exness header OCR inserts w: "@ sic w si"', () => {
  const draft = sandbox.window.FTA_SNAPLOG_OCR.parse([
    '#697843146',
    '@ sic w si +0.78 USD',
    'Sell 0.01 at 48057.58 47979.61',
    'Open Price 48057.58',
    'Close Price 47979.61',
    'Open time 23 Dec 2026 01:38:39',
    'Close time 23 Dec 2026 01:42:23',
    'Closed by (Stop Loss)',
    'Swap 0.00 USD',
    'Commission 0.00 USD',
    'Stop Loss 47,979.61',
    'Take Profit 47,509.61'
  ].join('\\n'), 90);
  assert.equal(draft.ref, '697843146');
  assert.equal(draft.pair, 'BTC');
  assert.equal(draft.dir, 'SELL');
  assert.equal(draft.lots, '0.01');
  assert.equal(draft.open, '48057.58');
  assert.equal(draft.close, '47979.61');
  assert.equal(draft.ot, '2026-12-23T01:38:39');
  assert.equal(draft.ct, '2026-12-23T01:42:23');
  assert.equal(draft.closedBy, 'SL');
  assert.equal(draft.pl, '0.78');
  assert.equal(draft.plCurrency, 'USD');
  assert.deepEqual(Array.from(draft.missing), []);
});
