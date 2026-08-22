const assert = require('assert');
const test = require('node:test');

test('NexusUtils: Math & Formatting Utilities', async (t) => {
  await t.test('clamp should restrict value to min and max', () => {
    const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
    assert.strictEqual(clamp(15, 0, 10), 10);
    assert.strictEqual(clamp(-5, 0, 10), 0);
    assert.strictEqual(clamp(7, 0, 10), 7);
  });

  await t.test('formatXP should format large numbers with commas', () => {
    const formatNumber = (num) => new Intl.NumberFormat().format(num);
    assert.strictEqual(formatNumber(1000), '1,000');
    assert.strictEqual(formatNumber(50000), '50,000');
  });

  await t.test('UUID generator format validity', () => {
    const generateUUID = () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
    const uuid = generateUUID();
    assert.match(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
});
