import type {
  LoginCredentials,
  LoginValidationErrors,
  ValidationResult,
} from '../types/auth';

export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 32;
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

export const LOGIN_CREDENTIALS: ReadonlyArray<LoginCredentials> = [
  {
    username: 'pratham',
    password: 'prathampai',
  },
];

const USERNAME_PATTERN = /^[a-zA-Z0-9._-]+$/;

/**
 * Validates the username input for presence, length, and allowed characters.
 */
export function validateUsername(username: string): string | undefined {
  const trimmed = username.trim();

  if (!trimmed) {
    return 'Username is required.';
  }

  if (trimmed.length < USERNAME_MIN_LENGTH) {
    return `Username must be at least ${USERNAME_MIN_LENGTH} characters.`;
  }

  if (trimmed.length > USERNAME_MAX_LENGTH) {
    return `Username must be at most ${USERNAME_MAX_LENGTH} characters.`;
  }

  if (!USERNAME_PATTERN.test(trimmed)) {
    return 'Username can only contain letters, numbers, dots, underscores, and hyphens.';
  }

  return undefined;
}

/**
 * Validates the password input for presence and length bounds.
 */
export function validatePassword(password: string): string | undefined {
  if (password.length === 0) {
    return 'Password is required.';
  }

  if (password.trim().length === 0) {
    return 'Password cannot be only spaces.';
  }

  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }

  if (password.length > PASSWORD_MAX_LENGTH) {
    return `Password must be at most ${PASSWORD_MAX_LENGTH} characters.`;
  }

  return undefined;
}

/**
 * Validates field format rules and returns both overall validity and field errors.
 */
export function validateLoginForm(values: LoginCredentials): ValidationResult {
  const errors: LoginValidationErrors = {};

  const usernameError = validateUsername(values.username);
  if (usernameError) {
    errors.username = usernameError;
  }

  const passwordError = validatePassword(values.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Verifies submitted credentials against configured login accounts.
 */
export function authenticateCredentials(values: LoginCredentials): boolean {
  const normalizedUsername = values.username.trim();
  return LOGIN_CREDENTIALS.some(
    (credential) =>
      credential.username === normalizedUsername &&
      credential.password === values.password,
  );
}
