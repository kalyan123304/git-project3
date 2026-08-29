const assert = require('assert');
const test = require('node:test');
const NexusA11y = require('../js/accessibility.js');

test('Accessibility (A11y) & Keyboard Engine Suite', async (t) => {
  await t.test('registerShortcut stores valid shortcut handlers', () => {
    let triggered = false;
    NexusA11y.registerShortcut('Ctrl+K', () => {
      triggered = true;
    }, 'Open Command Palette');

    const shortcuts = NexusA11y.getShortcuts();
    const found = shortcuts.find(s => s.rawCombo === 'Ctrl+K');

    assert.ok(found, 'Shortcut Ctrl+K should be registered');
    assert.strictEqual(found.description, 'Open Command Palette');

    // Simulate keydown event
    let prevented = false;
    NexusA11y.handleKeyDown({
      key: 'k',
      ctrlKey: true,
      altKey: false,
      shiftKey: false,
      preventDefault: () => { prevented = true; },
      target: { tagName: 'DIV' }
    });

    assert.strictEqual(triggered, true, 'Handler should execute');
    assert.strictEqual(prevented, true, 'Default action should be prevented');
  });

  await t.test('Shortcuts should NOT trigger when typing in input elements', () => {
    let triggered = false;
    NexusA11y.registerShortcut('Alt+Z', () => {
      triggered = true;
    }, 'Test Shortcut');

    NexusA11y.handleKeyDown({
      key: 'z',
      ctrlKey: false,
      altKey: true,
      shiftKey: false,
      preventDefault: () => {},
      target: { tagName: 'INPUT' }
    });

    assert.strictEqual(triggered, false, 'Handler should NOT execute inside input elements');
  });

  await t.test('Escape key shortcut triggers modal dismissal callback', () => {
    let closed = false;
    NexusA11y.registerShortcut('Escape', () => {
      closed = true;
    }, 'Close Modal');

    NexusA11y.handleKeyDown({
      key: 'Escape',
      ctrlKey: false,
      altKey: false,
      shiftKey: false,
      target: { tagName: 'INPUT' }
    });

    assert.strictEqual(closed, true, 'Escape key should trigger even inside inputs');
  });
});
