import { describe, expect, it } from 'vitest';
import { createInitialAccountFormValues } from '../data/crmOptions';
import {
  REQUIRED_ACCOUNT_FIELDS,
  validateCreateAccountForm,
} from './accountValidation';

describe('validateCreateAccountForm', () => {
  it('flags missing required fields on an empty form', () => {
    const values = createInitialAccountFormValues();
    const errors = validateCreateAccountForm(values);

    for (const { field } of REQUIRED_ACCOUNT_FIELDS) {
      if (field === 'accountStatus' || field === 'accountStage') {
        expect(errors[field]).toBeUndefined();
      } else {
        expect(errors[field]).toBeDefined();
      }
    }
  });

  it('validates email, phone, PAN, and pincode formats', () => {
    const values = {
      ...createInitialAccountFormValues(),
      accountName: 'Acme Corp',
      callBackDateTime: '2026-12-12T10:30',
      accountOwner: 'Pratham',
      source: 'Anchor Referral',
      sourceType: 'Distributor',
      businessStatus: 'Active',
      sourceDate: '2026-12-10',
      firstName: 'John',
      lastName: 'Doe',
      phoneNo: '123',
      email: 'not-an-email',
      profileType: 'Proprietor',
      typeOfBusiness: 'CPD',
      division: 'Working Capital',
      pan: 'INVALID',
      businessCity: 'Pune',
      businessState: 'Maharashtra',
      businessPincode: '12',
    };

    const errors = validateCreateAccountForm(values);

    expect(errors.phoneNo).toBe('Enter a valid 10-digit phone number.');
    expect(errors.email).toBe('Enter a valid email address.');
    expect(errors.pan).toBe('Enter a valid PAN (e.g. ABCDE1234F).');
    expect(errors.businessPincode).toBe('Enter a valid 6-digit pincode.');
  });

  it('returns no errors when all required fields are valid', () => {
    const values = {
      ...createInitialAccountFormValues(),
      accountName: 'Acme Corp',
      callBackDateTime: '2026-12-12T10:30',
      accountOwner: 'Pratham',
      source: 'Anchor Referral',
      sourceType: 'Distributor',
      businessStatus: 'Active',
      sourceDate: '2026-12-10',
      firstName: 'John',
      lastName: 'Doe',
      phoneNo: '9876543210',
      email: 'john@acmecorp.in',
      profileType: 'Proprietor',
      typeOfBusiness: 'CPD',
      division: 'Working Capital',
      pan: 'ABCDE1234F',
      businessCity: 'Pune',
      businessState: 'Maharashtra',
      businessPincode: '411001',
    };

    expect(validateCreateAccountForm(values)).toEqual({});
  });
});
