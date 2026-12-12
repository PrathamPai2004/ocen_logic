export interface LoginCredentials {
  username: string;
  password: string;
}

export type LoginField = keyof LoginCredentials;

export type LoginValidationErrors = Partial<Record<LoginField, string>>;

export type TouchedFields = Record<LoginField, boolean>;

export interface ValidationResult {
  isValid: boolean;
  errors: LoginValidationErrors;
}

export interface AuthUser {
  username: string;
  role: string;
  hasPaid: boolean;
}

export interface LoginPageProps {
  /** Optional callback invoked when client-side validation passes on submit. */
  onValidatedSubmit?: (credentials: LoginCredentials) => void;
}
