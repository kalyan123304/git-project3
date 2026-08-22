const assert = require('assert');
const test = require('node:test');

test('NexusValidator: Form & Security Validation', async (t) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  await t.test('Email validator accepts valid addresses', () => {
    assert.strictEqual(emailRegex.test('developer@nexusverse.io'), true);
    assert.strictEqual(emailRegex.test('alex.mercer@domain.org'), true);
  });

  await t.test('Email validator rejects invalid addresses', () => {
    assert.strictEqual(emailRegex.test('invalid-email'), false);
    assert.strictEqual(emailRegex.test('@no-username.com'), false);
  });

  await t.test('Password strength scoring algorithm', () => {
    const calculateStrength = (pwd) => {
      if (!pwd) return 0;
      let score = 0;
      if (pwd.length >= 8) score += 25;
      if (/[A-Z]/.test(pwd)) score += 25;
      if (/[0-9]/.test(pwd)) score += 25;
      if (/[^A-Za-z0-9]/.test(pwd)) score += 25;
      return score;
    };

    assert.strictEqual(calculateStrength('Pass123!'), 100);
    assert.strictEqual(calculateStrength('simple'), 0);
    assert.strictEqual(calculateStrength('password123'), 50);
  });
});
