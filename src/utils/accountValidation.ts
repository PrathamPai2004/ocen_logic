import type {
  CreateAccountErrors,
  CreateAccountField,
  CreateAccountFormValues,
} from '../types/crm';

export const REQUIRED_ACCOUNT_FIELDS: ReadonlyArray<{
  field: CreateAccountField;
  label: string;
}> = [
  { field: 'accountName', label: 'Account Name' },
  { field: 'callBackDateTime', label: 'Call Back Date/ Time' },
  { field: 'accountOwner', label: 'Account Owner' },
  { field: 'accountStatus', label: 'Account Status' },
  { field: 'source', label: 'Source' },
  { field: 'accountStage', label: 'Account Stage' },
  { field: 'sourceType', label: 'Source Type' },
  { field: 'businessStatus', label: 'Business Status' },
  { field: 'sourceDate', label: 'Source Date' },
  { field: 'firstName', label: 'First Name' },
  { field: 'lastName', label: 'Last Name' },
  { field: 'phoneNo', label: 'Phone No' },
  { field: 'email', label: 'Email' },
  { field: 'profileType', label: 'Profile Type' },
  { field: 'typeOfBusiness', label: 'Type of Business' },
  { field: 'division', label: 'Division' },
  { field: 'pan', label: 'PAN' },
  { field: 'businessCity', label: 'City' },
  { field: 'businessState', label: 'State' },
  { field: 'businessPincode', label: 'Pincode' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s-]{10,15}$/;
const PAN_PATTERN = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;
const PINCODE_PATTERN = /^[0-9]{6}$/;

/**
 * Validates all required fields and format constraints for creating an account.
 */
export function validateCreateAccountForm(
  values: CreateAccountFormValues,
): CreateAccountErrors {
  const errors: CreateAccountErrors = {};

  for (const { field, label } of REQUIRED_ACCOUNT_FIELDS) {
    if (values[field].trim().length === 0) {
      errors[field] = `${label} is required.`;
    }
  }

  const email = values.email.trim();
  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  const phone = values.phoneNo.trim();
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phoneNo = 'Enter a valid 10-digit phone number.';
  }

  const pan = values.pan.trim();
  if (pan && !PAN_PATTERN.test(pan)) {
    errors.pan = 'Enter a valid PAN (e.g. ABCDE1234F).';
  }

  const pincode = values.businessPincode.trim();
  if (pincode && !PINCODE_PATTERN.test(pincode)) {
    errors.businessPincode = 'Enter a valid 6-digit pincode.';
  }

  return errors;
}
