/**
 * ============================================================================
 * NEXUSVERSE - UNIVERSAL FORM VALIDATION & SECURITY ENGINE
 * ============================================================================
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusValidator = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class FormValidator {
    constructor() {
      this.patterns = {
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        username: /^[a-zA-Z0-9_]{3,20}$/,
        url: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
        phone: /^\+?[1-9]\d{1,14}$/
      };
    }

    validateEmail(email) {
      if (!email) return { isValid: false, message: 'Email address is required.' };
      if (!this.patterns.email.test(email)) {
        return { isValid: false, message: 'Please enter a valid email address.' };
      }
      return { isValid: true, message: '' };
    }

    validateUsername(username) {
      if (!username) return { isValid: false, message: 'Username is required.' };
      if (username.length < 3) return { isValid: false, message: 'Username must be at least 3 characters.' };
      if (username.length > 20) return { isValid: false, message: 'Username must not exceed 20 characters.' };
      if (!this.patterns.username.test(username)) {
        return { isValid: false, message: 'Username can only contain letters, numbers, and underscores.' };
      }
      return { isValid: true, message: '' };
    }

    calculatePasswordStrength(password) {
      if (!password) return { score: 0, label: 'Empty', color: '#64748b', suggestions: ['Enter a password'] };

      let score = 0;
      const suggestions = [];

      if (password.length >= 8) score += 25;
      else suggestions.push('Use at least 8 characters');

      if (password.length >= 12) score += 15;

      if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
        score += 25;
      } else {
        suggestions.push('Mix uppercase & lowercase letters');
      }

      if (/\d/.test(password)) {
        score += 20;
      } else {
        suggestions.push('Include at least one number');
      }

      if (/[^a-zA-Z0-9]/.test(password)) {
        score += 15;
      } else {
        suggestions.push('Include special characters (!@#$%^&*)');
      }

      score = Math.min(100, score);

      let label = 'Weak';
      let color = '#ef4444'; // Danger

      if (score >= 80) {
        label = 'Very Strong';
        color = '#10b981'; // Success
      } else if (score >= 60) {
        label = 'Strong';
        color = '#06b6d4'; // Cyan
      } else if (score >= 40) {
        label = 'Fair';
        color = '#f59e0b'; // Warning
      }

      return { score, label, color, suggestions };
    }

    validatePassword(password, minLength = 8) {
      if (!password) return { isValid: false, message: 'Password is required.' };
      if (password.length < minLength) {
        return { isValid: false, message: `Password must be at least ${minLength} characters long.` };
      }
      const strength = this.calculatePasswordStrength(password);
      if (strength.score < 40) {
        return { isValid: false, message: 'Password is too weak. ' + strength.suggestions.join('. ') };
      }
      return { isValid: true, message: '' };
    }

    validateMatch(val1, val2, fieldName = 'Passwords') {
      if (val1 !== val2) {
        return { isValid: false, message: `${fieldName} do not match.` };
      }
      return { isValid: true, message: '' };
    }

    validateRequired(value, fieldLabel = 'This field') {
      if (value === null || value === undefined || String(value).trim() === '') {
        return { isValid: false, message: `${fieldLabel} is required.` };
      }
      return { isValid: true, message: '' };
    }

    bindFormValidation(formElement, schema, onSubmitCallback) {
      if (!formElement) return;

      const validateInput = (inputName) => {
        const input = formElement.elements[inputName];
        if (!input) return true;

        const rules = schema[inputName];
        if (!rules) return true;

        const value = input.value;
        let result = { isValid: true, message: '' };

        if (rules.required) {
          result = this.validateRequired(value, rules.label || inputName);
        }

        if (result.isValid && rules.type === 'email') {
          result = this.validateEmail(value);
        }

        if (result.isValid && rules.type === 'username') {
          result = this.validateUsername(value);
        }

        if (result.isValid && rules.type === 'password') {
          result = this.validatePassword(value, rules.minLength || 8);
        }

        if (result.isValid && rules.matchField) {
          const matchInput = formElement.elements[rules.matchField];
          result = this.validateMatch(value, matchInput ? matchInput.value : '', rules.label || 'Fields');
        }

        const feedbackEl = formElement.querySelector(`[data-feedback-for="${inputName}"]`);
        if (!result.isValid) {
          input.classList.add('is-invalid');
          input.classList.remove('is-valid');
          if (feedbackEl) {
            feedbackEl.textContent = result.message;
            feedbackEl.className = 'form-feedback invalid-feedback';
          }
          return false;
        } else {
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
          if (feedbackEl) {
            feedbackEl.textContent = '';
            feedbackEl.className = 'form-feedback valid-feedback';
          }
          return true;
        }
      };

      // Live validation on blur and input
      Object.keys(schema).forEach(inputName => {
        const input = formElement.elements[inputName];
        if (input) {
          input.addEventListener('blur', () => validateInput(inputName));
          input.addEventListener('input', () => {
            if (input.classList.contains('is-invalid')) {
              validateInput(inputName);
            }
          });
        }
      });

      // Submit handler
      formElement.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        Object.keys(schema).forEach(inputName => {
          const valid = validateInput(inputName);
          if (!valid) isFormValid = false;
        });

        if (isFormValid && typeof onSubmitCallback === 'function') {
          const formData = new FormData(formElement);
          const data = Object.fromEntries(formData.entries());
          onSubmitCallback(data, e);
        }
      });
    }
  }

  return new FormValidator();
}));
