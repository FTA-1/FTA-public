const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');

function extractObject(source, declaration, from = 0) {
  const marker = source.indexOf(declaration, from);
  assert.notEqual(marker, -1, declaration + ' declaration must exist');
  const start = source.indexOf('{', marker);
  assert.notEqual(start, -1, declaration + ' object must start');
  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];

    if (lineComment) {
      if (ch === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (ch === '*' && next === '/') { blockComment = false; i++; }
      continue;
    }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { lineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}') {
      depth--;
      if (depth === 0) return { literal: source.slice(start, i + 1), end: i + 1 };
    }
  }
  throw new Error('Unclosed object for ' + declaration);
}

function loadLiteral(source, declaration, from = 0) {
  const found = extractObject(source, declaration, from);
  return { value: vm.runInNewContext('(' + found.literal + ')'), end: found.end };
}

function loadFullContent(source) {
  const initial = loadLiteral(source, 'const CONTENT=');
  const content = initial.value;
  let cursor = initial.end;
  while (true) {
    const marker = source.indexOf('Object.assign(CONTENT,', cursor);
    if (marker === -1) break;
    const assignment = extractObject(source, 'Object.assign(CONTENT,', marker);
    Object.assign(content, vm.runInNewContext('(' + assignment.literal + ')'));
    cursor = assignment.end;
  }
  return content;
}

test('the live Academy curriculum contains all 66 lessons across six categories', () => {
  const source = read('index.html');
  const categories = loadLiteral(source, 'const T=').value;
  const content = loadFullContent(source);
  const records = Object.values(categories).flat();
  const ids = records.map((item) => Number(item[0])).sort((a, b) => a - b);

  assert.equal(Object.keys(categories).length, 6);
  assert.equal(records.length, 66);
  assert.deepEqual(ids, Array.from({ length: 66 }, (_, i) => i));
  assert.equal(new Set(ids).size, 66);

  for (let id = 0; id < 66; id++) {
    assert.ok(content[id], 'lesson ' + id + ' must have content');
    assert.ok(Array.isArray(content[id].body) && content[id].body.length > 0,
      'lesson ' + id + ' must have lesson sections');
    assert.ok(Array.isArray(content[id].quiz) && content[id].quiz.length > 0,
      'lesson ' + id + ' must have a quiz');
    for (const [index, question] of content[id].quiz.entries()) {
      assert.ok(question.q && question.q.trim(), 'lesson ' + id + ' quiz ' + index + ' needs a question');
      assert.ok(Array.isArray(question.o) && question.o.length >= 3,
        'lesson ' + id + ' quiz ' + index + ' needs answer options');
      assert.ok(Number.isInteger(question.a) && question.a >= 0 && question.a < question.o.length,
        'lesson ' + id + ' quiz ' + index + ' needs a valid answer index');
    }
  }
});

test('every lesson has a generated visual path and Lesson 14 has matching dedicated sections', () => {
  const index = read('index.html');
  const visuals = read('academy-visuals.js');
  const categories = loadLiteral(index, 'const T=').value;
  const records = Object.values(categories).flat();

  assert.equal(records.length, 66);
  assert.match(visuals, /function mount\(id\)/);
  assert.match(visuals, /if\(!inserted\)\s*\{/,
    'non-special lessons must receive a fallback visual if no section match is found');
  assert.match(visuals, /if\(Number\(id\)===14 && insertCandleLessonVisuals\(host\)>0\)return;/,
    'Lesson 14 must fall back to the generic visual when dedicated headings are absent');
  assert.match(index, /<script src="\.\/academy-visuals\.js" defer><\/script>/,
    'the production app must load the visual generator');
  assert.doesNotMatch(index, /<script[^>]+lessons\.js/,
    'the obsolete lessons.js stub must not replace the live curriculum');
  assert.match(visuals, /window\.openLesson=wrapped/,
    'visual mounting must run after a lesson is opened');
  const ruleKeys = [...visuals.matchAll(/\['([a-z]+)',\//g)].map((match) => match[1]);
  for (const key of ruleKeys) {
    assert.match(visuals, new RegExp('\\b' + key + ':\\s*\\{name:'),
      'visual type ' + key + ' must have a matching teaching diagram');
  }

  const content = loadFullContent(index);
  const lesson14Headings = content[14].body.map((section) => section.h || '').join(' ');
  for (const heading of [
    'VOCABULARY OF CANDLES',
    'THE COMBINATIONS',
    'LOCATION IS EVERYTHING',
    'WICKS ARE FOOTPRINTS OF LIQUIDITY'
  ]) {
    assert.ok(lesson14Headings.includes(heading), 'Lesson 14 must contain ' + heading);
    assert.ok(visuals.includes(heading), 'Lesson 14 visual plan must match ' + heading);
  }
  const lesson15Headings = content[15].body.map((section) => section.h || '').join(' ');
  for (const heading of [
    'THE CORNERSTONE',
    'FLIPS AND RE-TESTS',
    'AUTHORITY: NOT ALL LEVELS ARE EQUAL',
    'USING WALLS IN YOUR PLAN'
  ]) {
    assert.ok(lesson15Headings.includes(heading), 'Lesson 15 must contain ' + heading);
    assert.ok(visuals.includes(heading), 'Lesson 15 dedicated visual plan must match ' + heading);
  }
  assert.match(visuals, /insertSupportResistanceLessonVisuals/);
  for (const concept of [
    'RESISTANCE ZONE',
    'SUPPORT ZONE',
    'OLD RESISTANCE → NEW SUPPORT',
    'WEEKLY • broader context',
    'ENTRY AREA',
    'STOP \/ INVALIDATION beyond zone',
    'TARGET: next wall'
  ]) {
    assert.ok(visuals.includes(concept), 'Lesson 15 visuals must explain ' + concept);
  }
  assert.match(visuals, /not live market data/,
    'generated diagrams must be disclosed as schematic teaching aids');
});

test('Lifetime receives current Ultimate access but is excluded from future premium feature upgrades', () => {
  const index = read('index.html');
  const verifier = read('supabase/functions/verify-purchase/index.ts');

  assert.match(index, /S\.ult\s*=\s*verifiedTier\s*===\s*'ultimate'\s*\|\|\s*verifiedTier\s*===\s*'lifetime'/);
  assert.match(index, /S\.tier\s*=\s*verifiedTier\s*===\s*'lifetime'\s*\?\s*'life'/);
  assert.match(index, /function hasFutureFeatureUpgradeAccess\(\)\{ return S\.tier==='ult'; \}/);
  assert.match(index, /FTA_HAS_FUTURE_FEATURE_UPGRADE=hasFutureFeatureUpgradeAccess/);
  assert.match(index, /var isFounder=\(uid==='48e1a0ba-3f0c-4a2c-98ce-60b14614f6c4'\)/);
  assert.match(index, /t==='ultimate' && !exp && isFounder/,
    'perpetual Ultimate without a Lifetime purchase must be restricted to the authorised founder account');
  assert.match(verifier, /lifetime_pro/);
  assert.match(verifier, /purchase\.purchaseStateContext\?\.purchaseState/);
});

test('SnapLog asks permission and discloses the OCR download before loading OCR assets', () => {
  const index = read('index.html');
  const snaplog = read('snaplog.js');
  const ocr = read('snaplog-ocr.js');
  const sw = read('sw.js');

  assert.doesNotMatch(index, /<script[^>]+vendor\/tesseract\/tesseract\.min\.js/,
    'OCR runtime must not load with the main app shell');
  assert.match(snaplog, /requestDownloadConsent\(\)/);
  assert.match(ocr, /function releaseWorker\(\)/);
  assert.match(snaplog, /FTA_SNAPLOG_OCR\.releaseWorker\(\)/);
  assert.match(ocr, /window\.confirm/);
  assert.match(ocr, /up to about 9 MB/);
  assert.match(sw, /fta-v7/);
  assert.doesNotMatch(sw, /cache\.add\(['"]\.\/vendor\/tesseract\/tesseract\.min\.js/,
    'service-worker installation must not silently preload OCR assets');
});

test('the Free dashboard preview contains no fabricated live entries or prices', () => {
  const index = read('index.html');
  assert.match(index, /Educational dashboard preview — examples only/);
  assert.doesNotMatch(index, /Entry 67,240|TP 68,100|SL 66,800|Entry 2,412|TP 2,465|SL 2,388/);
  assert.doesNotMatch(index, /70–80% of retail accounts lose money/);
  assert.doesNotMatch(index, /padding-bottom:10px"<Payments/);
});

test('market dashboards identify their public reference feeds and Telegram transfer behavior', () => {
  const btc = read('btcusd_dashboard.html');
  const gold = read('xauusd_dashboard.html');
  const privacy = read('privacy.html');

  assert.match(btc, /BTC\/USDT REFERENCE — EDUCATIONAL SIGNALS/);
  assert.match(btc, /not an Exness BTCUSD quote or execution feed/i);
  assert.doesNotMatch(btc, /same underlying price Exness quotes from/i);
  assert.match(gold, /GOLD REFERENCE — PAXG\/USDT PROXY/);
  assert.match(gold, /PAXG\/USDT is not XAUUSD/i);
  assert.doesNotMatch(gold, /tracks spot XAUUSD closely/i);

  for (const page of [btc, gold]) {
    assert.match(page, /Keep the dashboard open and online to receive alerts/);
    assert.match(page, /saved only in this browser's local storage/);
    assert.match(page, /sent directly to Telegram's Bot API over HTTPS/);
  }
  assert.match(privacy, /BTC and gold-reference dashboards let you enter/);
});
