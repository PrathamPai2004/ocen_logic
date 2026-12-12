import { type ChangeEvent, type FormEvent, useRef, useState } from 'react';
import type {
  LoginCredentials,
  LoginField,
  LoginPageProps,
  TouchedFields,
} from '../types/auth';
import {
  authenticateCredentials,
  validateLoginForm,
} from '../utils/validation';
import {
  AlertCircleIcon,
  BrandMarkIcon,
  CheckCircleIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  UserIcon,
} from './Icons';
import './LoginPage.css';

const INITIAL_VALUES: LoginCredentials = {
  username: '',
  password: '',
};

const INITIAL_TOUCHED: TouchedFields = {
  username: false,
  password: false,
};

/**
 * Accessible username and password login page with client-side validation.
 */
export function LoginPage({ onValidatedSubmit }: LoginPageProps) {
  const [values, setValues] = useState<LoginCredentials>(INITIAL_VALUES);
  const [touched, setTouched] = useState<TouchedFields>(INITIAL_TOUCHED);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoginSuccessful, setIsLoginSuccessful] = useState(false);

  const usernameInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const validation = validateLoginForm(values);

  const usernameError =
    touched.username || hasSubmitted ? validation.errors.username : undefined;
  const passwordError =
    touched.password || hasSubmitted ? validation.errors.password : undefined;

  function handleFieldChange(field: LoginField) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (authError !== null) {
        setAuthError(null);
      }
      if (isLoginSuccessful) {
        setIsLoginSuccessful(false);
      }
    };
  }

  function handleFieldBlur(field: LoginField) {
    return () => {
      setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitted(true);
    setTouched({ username: true, password: true });

    const result = validateLoginForm(values);
    if (!result.isValid) {
      setAuthError(null);
      setIsLoginSuccessful(false);
      if (result.errors.username) {
        usernameInputRef.current?.focus();
      } else if (result.errors.password) {
        passwordInputRef.current?.focus();
      }
      return;
    }

    const normalizedCredentials: LoginCredentials = {
      username: values.username.trim(),
      password: values.password,
    };

    if (!authenticateCredentials(normalizedCredentials)) {
      setIsLoginSuccessful(false);
      setAuthError('Invalid username or password.');
      passwordInputRef.current?.focus();
      return;
    }

    setAuthError(null);
    setIsLoginSuccessful(true);
    onValidatedSubmit?.(normalizedCredentials);
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-heading">
        <header className="login-header">
          <div className="login-brand">
            <BrandMarkIcon className="login-brand-icon" />
            <span className="login-brand-name">Ocen Logic</span>
          </div>
          <h1 id="login-heading" className="login-title">
            Sign in
          </h1>
          <p className="login-subtitle">
            Enter your username and password to continue.
          </p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <div
              className={`input-wrapper${
                usernameError ? ' input-wrapper--error' : ''
              }`}
            >
              <UserIcon className="input-leading-icon" />
              <input
                ref={usernameInputRef}
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder="Enter your username"
                className={`form-input${
                  usernameError ? ' form-input--error' : ''
                }`}
                value={values.username}
                onChange={handleFieldChange('username')}
                onBlur={handleFieldBlur('username')}
                aria-invalid={Boolean(usernameError)}
                aria-describedby={usernameError ? 'username-error' : undefined}
              />
            </div>
            {usernameError ? (
              <p id="username-error" className="field-error" role="alert">
                <AlertCircleIcon className="field-error-icon" />
                <span>{usernameError}</span>
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div
              className={`input-wrapper${
                passwordError ? ' input-wrapper--error' : ''
              }`}
            >
              <LockIcon className="input-leading-icon" />
              <input
                ref={passwordInputRef}
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                className={`form-input form-input--with-toggle${
                  passwordError ? ' form-input--error' : ''
                }`}
                value={values.password}
                onChange={handleFieldChange('password')}
                onBlur={handleFieldBlur('password')}
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? 'password-error' : undefined}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <EyeOffIcon className="password-toggle-icon" />
                ) : (
                  <EyeIcon className="password-toggle-icon" />
                )}
              </button>
            </div>
            {passwordError ? (
              <p id="password-error" className="field-error" role="alert">
                <AlertCircleIcon className="field-error-icon" />
                <span>{passwordError}</span>
              </p>
            ) : null}
          </div>

          {authError ? (
            <div className="status-banner status-banner--error" role="alert">
              <AlertCircleIcon className="status-banner-icon" />
              <span>{authError}</span>
            </div>
          ) : null}

          {isLoginSuccessful ? (
            <div className="status-banner" role="status" aria-live="polite">
              <CheckCircleIcon className="status-banner-icon" />
              <span>Login Successful</span>
            </div>
          ) : null}

          <button type="submit" className="submit-button">
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}
