import { describe, expect, it } from 'vitest';
import {
  PASSWORD_MAX_LENGTH,
  USERNAME_MAX_LENGTH,
  authenticateCredentials,
  validateLoginForm,
  validatePassword,
  validateUsername,
} from './validation';

describe('validateUsername', () => {
  it('requires a non-empty username', () => {
    expect(validateUsername('')).toBe('Username is required.');
    expect(validateUsername('   ')).toBe('Username is required.');
  });

  it('enforces minimum and maximum username length', () => {
    expect(validateUsername('ab')).toBe(
      'Username must be at least 3 characters.',
    );
    expect(validateUsername('  ab  ')).toBe(
      'Username must be at least 3 characters.',
    );
    expect(validateUsername('a'.repeat(USERNAME_MAX_LENGTH + 1))).toBe(
      `Username must be at most ${USERNAME_MAX_LENGTH} characters.`,
    );
  });

  it('rejects unsupported characters', () => {
    expect(validateUsername('alice smith')).toBe(
      'Username can only contain letters, numbers, dots, underscores, and hyphens.',
    );
    expect(validateUsername('alice@example.com')).toBe(
      'Username can only contain letters, numbers, dots, underscores, and hyphens.',
    );
  });

  it('accepts valid usernames', () => {
    expect(validateUsername('alice')).toBeUndefined();
    expect(validateUsername('john.doe_99-admin')).toBeUndefined();
    expect(validateUsername('  alice_01  ')).toBeUndefined();
  });
});

describe('validatePassword', () => {
  it('requires a non-empty password', () => {
    expect(validatePassword('')).toBe('Password is required.');
    expect(validatePassword('        ')).toBe(
      'Password cannot be only spaces.',
    );
  });

  it('enforces minimum and maximum password length', () => {
    expect(validatePassword('1234567')).toBe(
      'Password must be at least 8 characters.',
    );
    expect(validatePassword('p'.repeat(PASSWORD_MAX_LENGTH + 1))).toBe(
      `Password must be at most ${PASSWORD_MAX_LENGTH} characters.`,
    );
  });

  it('accepts valid passwords', () => {
    expect(validatePassword('secret123')).toBeUndefined();
    expect(validatePassword('correct horse battery staple')).toBeUndefined();
  });
});

describe('validateLoginForm', () => {
  it('returns field errors when credentials are invalid', () => {
    const result = validateLoginForm({ username: '', password: '123' });

    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual({
      username: 'Username is required.',
      password: 'Password must be at least 8 characters.',
    });
  });

  it('returns only the failing field error when one field is valid', () => {
    const result = validateLoginForm({
      username: 'alice_01',
      password: '',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual({
      password: 'Password is required.',
    });
  });

  it('returns valid result when both fields pass format validation', () => {
    const result = validateLoginForm({
      username: 'alice_01',
      password: 'strong-password-1',
    });

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });
});

describe('authenticateCredentials', () => {
  it('accepts matching configured credentials with surrounding whitespace on username', () => {
    expect(
      authenticateCredentials({
        username: '  pratham  ',
        password: 'prathampai',
      }),
    ).toBe(true);
  });

  it('rejects non-matching credentials', () => {
    expect(
      authenticateCredentials({
        username: 'pratham',
        password: 'wrongpassword',
      }),
    ).toBe(false);
    expect(
      authenticateCredentials({
        username: 'unknown_user',
        password: 'prathampai',
      }),
    ).toBe(false);
  });
});
