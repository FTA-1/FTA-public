const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const visualsSource = fs.readFileSync(path.join(root, 'lesson-visuals-16-20.js'), 'utf8');
const indexSource = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function loadVisuals() {
  const window = {};
  const document = {
    createElement: () => ({ setAttribute() {}, append() {}, appendChild() {} }),
    head: { appendChild() {} },
    getElementById: () => null
  };
  vm.runInNewContext(visualsSource, { window, document, Map, Number, String, Array, Object });
  return window.FTALessonVisuals16to20;
}

test('Lessons 16–20 have exact section-to-concept visual mappings', () => {
  const api = loadVisuals();
  assert.ok(api, 'the exact lesson visual module must initialise');

  const expected = {
    16: [
      'DRAWING TRENDLINES THAT MEAN SOMETHING',
      'CHANNELS: THE TREND WITH WALLS',
      'A BROKEN TRENDLINE IS A WARNING, NOT A VERDICT'
    ],
    17: [
      'THE CLASSIC REVERSAL SHAPES',
      'NECKLINES, CONFIRMATION AND TARGETS',
      'CONTEXT DECIDES THE PATTERN’S WORTH'
    ],
    18: [
      'FLAGS, PENNANTS AND THE IMPULSE RULE',
      'TRIANGLES AND RECTANGLES: THE BILATERAL FAMILY',
      'TRADING THE BREAK PROPERLY'
    ],
    19: [
      'WHAT A MOVING AVERAGE ACTUALLY IS',
      'THE STACK AND THE CROSS',
      'AVERAGES AS DYNAMIC LEVELS'
    ],
    20: [
      'WHAT OSCILLATORS MEASURE',
      'DIVERGENCE: THE EARLY WARNING',
      'OVERBOUGHT IS NOT A SELL SIGNAL',
      'CONFLUENCE OR NOTHING'
    ]
  };

  for (const [id, headings] of Object.entries(expected)) {
    assert.equal(api.lessons[id].length, headings.length, 'Lesson ' + id + ' section count');
    for (const heading of headings) {
      assert.ok(api.hasExactMapping(id, heading), 'Lesson ' + id + ' must map exact heading: ' + heading);
      assert.ok(indexSource.includes(heading), 'Lesson ' + id + ' heading must exist in live curriculum: ' + heading);
    }
  }
});

test('Every visual mapping references a registered concept-specific renderer', () => {
  const api = loadVisuals();
  const renderers = new Set(api.renderers);
  for (const [id, plans] of Object.entries(api.lessons)) {
    for (const [heading, renderer] of plans) {
      assert.ok(renderers.has(renderer), 'Lesson ' + id + ' section "' + heading + '" needs renderer ' + renderer);
    }
  }
  assert.equal(api.renderers.length, 14);
});

test('The exact visual module loads after the existing lesson visual script', () => {
  const oldIndex = indexSource.indexOf('<script src="./academy-visuals.js" defer></script>');
  const newIndex = indexSource.indexOf('<script src="./lesson-visuals-16-20.js" defer></script>');
  assert.ok(oldIndex >= 0, 'existing visual script remains loaded');
  assert.ok(newIndex > oldIndex, 'exact mapping module must load after the legacy visual renderer');
  assert.match(visualsSource, /Educational schematic only/);
  assert.match(visualsSource, /not live market data/);
});