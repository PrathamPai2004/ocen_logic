import { type FormEvent, type ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircleIcon } from '../components/Icons';
import {
  ACCOUNT_OWNER_OPTIONS,
  ACCOUNT_STAGE_OPTIONS,
  ACCOUNT_STATUS_OPTIONS,
  BUSINESS_REGISTRATION_OPTIONS,
  BUSINESS_STATUS_OPTIONS,
  CITY_OPTIONS,
  DIVISION_OPTIONS,
  LANGUAGE_OPTIONS,
  OWNERSHIP_OPTIONS,
  PHONE_EMAIL_STATUS_OPTIONS,
  PRIORITY_ACCOUNT_OPTIONS,
  PROFILE_TYPE_OPTIONS,
  RELATIONSHIP_OPTIONS,
  SOURCE_OPTIONS,
  SOURCE_TYPE_OPTIONS,
  STATE_OPTIONS,
  TYPE_OF_BUSINESS_OPTIONS,
  createInitialAccountFormValues,
} from '../data/crmOptions';
import type {
  CreateAccountErrors,
  CreateAccountField,
  CreateAccountFormValues,
} from '../types/crm';
import { validateCreateAccountForm } from '../utils/accountValidation';
import '../styles/crmPages.css';
import './CreateAccountPage.css';

interface CreateAccountPageProps {
  onCreateAccount: (values: CreateAccountFormValues) => void;
}

interface FieldRowProps {
  id: CreateAccountField;
  label: string;
  required?: boolean;
  error?: string;
  isTextarea?: boolean;
  children: ReactNode;
}

function FormCell({
  id,
  label,
  required,
  error,
  isTextarea,
  children,
}: FieldRowProps) {
  return (
    <div className={`form-cell${isTextarea ? ' form-cell--textarea' : ''}`}>
      <label htmlFor={id} className="form-cell-label">
        {label}
        {required ? (
          <span className="required-star" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <div className="form-cell-control-wrap">
        {children}
        {error ? (
          <span id={`${id}-error`} className="crm-control-error" role="alert">
            {error}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Multi-section Create New Account page mirroring the CRM account intake form.
 */
export function CreateAccountPage({ onCreateAccount }: CreateAccountPageProps) {
  const navigate = useNavigate();
  const [values, setValues] = useState<CreateAccountFormValues>(
    createInitialAccountFormValues,
  );
  const [errors, setErrors] = useState<CreateAccountErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  function updateField(field: CreateAccountField, value: string) {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (hasSubmitted) {
        setErrors(validateCreateAccountForm(next));
      }
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitted(true);

    const validationErrors = validateCreateAccountForm(values);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as CreateAccountField[];
    if (errorKeys.length > 0) {
      const firstInvalidEl = document.getElementById(errorKeys[0]);
      firstInvalidEl?.focus();
      firstInvalidEl?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
      return;
    }

    onCreateAccount(values);
    navigate('/accounts', {
      state: { createdAccountName: values.accountName.trim() },
    });
  }

  function renderTextInput(
    field: CreateAccountField,
    options?: {
      type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'datetime-local';
      placeholder?: string;
      list?: string;
    },
  ) {
    const error = errors[field];
    return (
      <input
        id={field}
        name={field}
        type={options?.type ?? 'text'}
        list={options?.list}
        placeholder={options?.placeholder}
        className={`crm-input${error ? ' crm-control--error' : ''}`}
        value={values[field]}
        onChange={(e) => updateField(field, e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${field}-error` : undefined}
      />
    );
  }

  function renderSelect(
    field: CreateAccountField,
    items: readonly string[],
    placeholder = 'Select',
  ) {
    const error = errors[field];
    return (
      <select
        id={field}
        name={field}
        className={`crm-select${error ? ' crm-control--error' : ''}`}
        value={values[field]}
        onChange={(e) => updateField(field, e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${field}-error` : undefined}
      >
        <option value="">{placeholder}</option>
        {items.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form className="create-account-page" onSubmit={handleSubmit} noValidate>
      <header className="create-account-topbar">
        <h1 className="create-account-title">Create New Account</h1>
        <div className="create-account-actions">
          <button
            type="button"
            className="btn-secondary-white"
            onClick={() => navigate('/accounts')}
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary-blue">
            Create Account
          </button>
        </div>
      </header>

      {errorCount > 0 ? (
        <div className="create-account-error-summary" role="alert">
          <AlertCircleIcon className="create-account-error-icon" />
          <span>
            Please complete the required fields highlighted below ({errorCount}{' '}
            remaining).
          </span>
        </div>
      ) : null}

      <datalist id="crm-states-list">
        {STATE_OPTIONS.map((state) => (
          <option key={state} value={state} />
        ))}
      </datalist>

      <datalist id="crm-cities-list">
        {CITY_OPTIONS.map((city) => (
          <option key={city} value={city} />
        ))}
      </datalist>

      <div className="create-account-card">
        {/* Section 1: ACCOUNT DETAILS */}
        <section className="form-section" aria-labelledby="section-account">
          <h2 id="section-account" className="form-section-banner">
            ACCOUNT DETAILS
          </h2>
          <div className="form-section-grid">
            <FormCell
              id="accountName"
              label="Account Name"
              required
              error={errors.accountName}
            >
              {renderTextInput('accountName', {
                placeholder: "e.g. Acme Corp or John's Enterprise",
              })}
            </FormCell>

            <FormCell
              id="callBackDateTime"
              label="Call Back Date/ Time"
              required
              error={errors.callBackDateTime}
            >
              {renderTextInput('callBackDateTime', {
                type: 'datetime-local',
                placeholder: 'Pick Date & Time',
              })}
            </FormCell>

            <FormCell
              id="accountOwner"
              label="Account Owner"
              required
              error={errors.accountOwner}
            >
              {renderSelect(
                'accountOwner',
                ACCOUNT_OWNER_OPTIONS,
                'Select Account Owner',
              )}
            </FormCell>

            <FormCell
              id="accountStatus"
              label="Account Status"
              required
              error={errors.accountStatus}
            >
              {renderSelect('accountStatus', ACCOUNT_STATUS_OPTIONS)}
            </FormCell>

            <FormCell
              id="source"
              label="Source"
              required
              error={errors.source}
            >
              {renderSelect('source', SOURCE_OPTIONS)}
            </FormCell>

            <FormCell
              id="accountStage"
              label="Account Stage"
              required
              error={errors.accountStage}
            >
              {renderSelect('accountStage', ACCOUNT_STAGE_OPTIONS)}
            </FormCell>

            <FormCell
              id="sourceType"
              label="Source Type"
              required
              error={errors.sourceType}
            >
              {renderSelect('sourceType', SOURCE_TYPE_OPTIONS)}
            </FormCell>

            <FormCell
              id="businessStatus"
              label="Business Status"
              required
              error={errors.businessStatus}
            >
              {renderSelect('businessStatus', BUSINESS_STATUS_OPTIONS)}
            </FormCell>

            <FormCell
              id="sourceDate"
              label="Source Date"
              required
              error={errors.sourceDate}
            >
              {renderTextInput('sourceDate', {
                type: 'date',
                placeholder: 'Pick Date',
              })}
            </FormCell>

            <FormCell id="phoneEmailStatus" label="Phone/Email Status">
              {renderSelect(
                'phoneEmailStatus',
                PHONE_EMAIL_STATUS_OPTIONS,
                'Select phone statuses...',
              )}
            </FormCell>

            <FormCell
              id="sourceDescription"
              label="Source Description"
              isTextarea
            >
              <textarea
                id="sourceDescription"
                name="sourceDescription"
                className="crm-textarea"
                value={values.sourceDescription}
                onChange={(e) =>
                  updateField('sourceDescription', e.target.value)
                }
              />
            </FormCell>

            <FormCell id="priorityAccount" label="Priority Account">
              {renderSelect('priorityAccount', PRIORITY_ACCOUNT_OPTIONS)}
            </FormCell>

            <FormCell id="distributorCode" label="Distributor Code">
              {renderTextInput('distributorCode')}
            </FormCell>
          </div>
        </section>

        {/* Section 2: CUSTOMER BASIC DETAILS */}
        <section className="form-section" aria-labelledby="section-basic">
          <h2 id="section-basic" className="form-section-banner">
            CUSTOMER BASIC DETAILS
          </h2>
          <div className="form-section-grid">
            <FormCell
              id="firstName"
              label="First Name"
              required
              error={errors.firstName}
            >
              {renderTextInput('firstName')}
            </FormCell>

            <FormCell
              id="lastName"
              label="Last Name"
              required
              error={errors.lastName}
            >
              {renderTextInput('lastName')}
            </FormCell>

            <FormCell
              id="phoneNo"
              label="Phone No"
              required
              error={errors.phoneNo}
            >
              {renderTextInput('phoneNo', { type: 'tel' })}
            </FormCell>

            <FormCell id="mothersName" label="Mother's Name">
              {renderTextInput('mothersName')}
            </FormCell>

            <FormCell id="email" label="Email" required error={errors.email}>
              {renderTextInput('email', { type: 'email' })}
            </FormCell>

            <FormCell
              id="preferredLanguageSupport"
              label="Preferred Language Support"
            >
              {renderSelect(
                'preferredLanguageSupport',
                LANGUAGE_OPTIONS,
                'Select languages...',
              )}
            </FormCell>

            <FormCell
              id="profileType"
              label="Profile Type"
              required
              error={errors.profileType}
            >
              {renderSelect('profileType', PROFILE_TYPE_OPTIONS)}
            </FormCell>
          </div>
        </section>

        {/* Section 3: CUSTOMER BUSINESS DETAILS */}
        <section className="form-section" aria-labelledby="section-business">
          <h2 id="section-business" className="form-section-banner">
            CUSTOMER BUSINESS DETAILS
          </h2>
          <div className="form-section-grid">
            <FormCell
              id="businessVintage"
              label="Business Vintage (with Anchor)"
            >
              {renderTextInput('businessVintage', { type: 'number' })}
            </FormCell>

            <FormCell
              id="typeOfBusiness"
              label="Type of Business"
              required
              error={errors.typeOfBusiness}
            >
              {renderSelect('typeOfBusiness', TYPE_OF_BUSINESS_OPTIONS)}
            </FormCell>

            <FormCell
              id="businessRegistrationType"
              label="Business Registration Type"
            >
              {renderSelect(
                'businessRegistrationType',
                BUSINESS_REGISTRATION_OPTIONS,
              )}
            </FormCell>

            <FormCell
              id="division"
              label="Division"
              required
              error={errors.division}
            >
              {renderSelect('division', DIVISION_OPTIONS)}
            </FormCell>

            <FormCell id="suppliers" label="Suppliers">
              {renderTextInput('suppliers')}
            </FormCell>

            <FormCell id="pan" label="PAN" required error={errors.pan}>
              {renderTextInput('pan')}
            </FormCell>

            <FormCell id="businessDescription" label="Description">
              {renderTextInput('businessDescription')}
            </FormCell>
          </div>
        </section>

        {/* Section 4: ADDRESS INFORMATION OF BUSINESS PREMISE */}
        <section
          className="form-section"
          aria-labelledby="section-business-address"
        >
          <h2 id="section-business-address" className="form-section-banner">
            ADDRESS INFORMATION OF BUSINESS PREMISE
          </h2>
          <div className="form-section-grid">
            <FormCell id="businessStreet" label="Street">
              {renderTextInput('businessStreet')}
            </FormCell>

            <FormCell
              id="businessCity"
              label="City"
              required
              error={errors.businessCity}
            >
              {renderTextInput('businessCity', {
                placeholder: 'Search City...',
                list: 'crm-cities-list',
              })}
            </FormCell>

            <FormCell
              id="businessState"
              label="State"
              required
              error={errors.businessState}
            >
              {renderTextInput('businessState', {
                placeholder: 'Search State...',
                list: 'crm-states-list',
              })}
            </FormCell>

            <FormCell id="businessCountry" label="Country">
              {renderTextInput('businessCountry')}
            </FormCell>

            <FormCell
              id="businessPincode"
              label="Pincode"
              required
              error={errors.businessPincode}
            >
              {renderTextInput('businessPincode', {
                placeholder: 'Search Pincode...',
              })}
            </FormCell>

            <FormCell
              id="businessYearsResiding"
              label="No of Years residing in Business Premise"
            >
              {renderTextInput('businessYearsResiding', { type: 'number' })}
            </FormCell>

            <FormCell
              id="businessLocationGps"
              label="Residential Location GPS"
            >
              {renderTextInput('businessLocationGps')}
            </FormCell>

            <FormCell
              id="businessPremiseOwnership"
              label="Business Premise Ownership"
            >
              {renderSelect('businessPremiseOwnership', OWNERSHIP_OPTIONS)}
            </FormCell>
          </div>
        </section>

        {/* Section 5: ADDRESS INFORMATION OF RESIDENCE - APPLICANT */}
        <section
          className="form-section"
          aria-labelledby="section-applicant-address"
        >
          <h2 id="section-applicant-address" className="form-section-banner">
            ADDRESS INFORMATION OF RESIDENCE - APPLICANT
          </h2>
          <div className="form-section-grid">
            <FormCell id="applicantStreet" label="Street">
              {renderTextInput('applicantStreet')}
            </FormCell>

            <FormCell id="applicantPincode" label="Pincode">
              {renderTextInput('applicantPincode', {
                placeholder: 'Enter Pincode',
              })}
            </FormCell>

            <FormCell id="applicantState" label="State">
              {renderSelect('applicantState', STATE_OPTIONS, 'Select State')}
            </FormCell>

            <FormCell
              id="applicantYearsResiding"
              label="No of Years residing in current residence"
            >
              {renderTextInput('applicantYearsResiding', { type: 'number' })}
            </FormCell>

            <FormCell id="applicantCity" label="City">
              {renderSelect('applicantCity', CITY_OPTIONS, 'Select City')}
            </FormCell>

            <FormCell
              id="applicantResidenceOwnership"
              label="Residence Ownership"
            >
              {renderSelect('applicantResidenceOwnership', OWNERSHIP_OPTIONS)}
            </FormCell>

            <FormCell id="applicantCountry" label="Country">
              {renderTextInput('applicantCountry')}
            </FormCell>

            <FormCell
              id="applicantLocationGps"
              label="Residential Location GPS"
            >
              {renderTextInput('applicantLocationGps')}
            </FormCell>
          </div>
        </section>

        {/* Section 6: ADDRESS INFORMATION OF RESIDENCE - CO APPLICANT */}
        <section
          className="form-section"
          aria-labelledby="section-coapplicant-address"
        >
          <h2
            id="section-coapplicant-address"
            className="form-section-banner"
          >
            ADDRESS INFORMATION OF RESIDENCE - CO APPLICANT
          </h2>
          <div className="form-section-grid">
            <FormCell id="coApplicantName" label="Name">
              {renderTextInput('coApplicantName')}
            </FormCell>

            <FormCell id="coApplicantCity" label="City">
              {renderSelect('coApplicantCity', CITY_OPTIONS, 'Select City')}
            </FormCell>

            <FormCell id="coApplicantPhone" label="Phone">
              {renderTextInput('coApplicantPhone', { type: 'tel' })}
            </FormCell>

            <FormCell id="coApplicantCountry" label="Country">
              {renderTextInput('coApplicantCountry')}
            </FormCell>

            <FormCell
              id="coApplicantRelationship"
              label="Relationship with Applicant"
            >
              {renderSelect('coApplicantRelationship', RELATIONSHIP_OPTIONS)}
            </FormCell>

            <FormCell id="coApplicantPincode" label="Pincode">
              {renderTextInput('coApplicantPincode', {
                placeholder: 'Enter Pincode',
              })}
            </FormCell>

            <FormCell id="coApplicantEmail" label="Email">
              {renderTextInput('coApplicantEmail', { type: 'email' })}
            </FormCell>

            <FormCell
              id="coApplicantYearsResiding"
              label="No of Years residing in current residence"
            >
              {renderTextInput('coApplicantYearsResiding', { type: 'number' })}
            </FormCell>

            <FormCell id="coApplicantStreet" label="Street">
              {renderTextInput('coApplicantStreet')}
            </FormCell>

            <FormCell
              id="coApplicantResidenceOwnership"
              label="Residence Ownership"
            >
              {renderSelect(
                'coApplicantResidenceOwnership',
                OWNERSHIP_OPTIONS,
              )}
            </FormCell>

            <FormCell id="coApplicantState" label="State">
              {renderSelect('coApplicantState', STATE_OPTIONS, 'Select State')}
            </FormCell>

            <FormCell
              id="coApplicantLocationGps"
              label="Residential Location GPS"
            >
              {renderTextInput('coApplicantLocationGps')}
            </FormCell>
          </div>
        </section>

        {/* Section 7: REFERENCES FROM CUSTOMER */}
        <section
          className="form-section"
          aria-labelledby="section-references"
        >
          <h2 id="section-references" className="form-section-banner">
            REFERENCES FROM CUSTOMER
          </h2>
          <div className="form-section-grid">
            <FormCell id="reference1Name" label="Name of Person 1">
              {renderTextInput('reference1Name')}
            </FormCell>

            <FormCell id="reference2Name" label="Name of Person 2">
              {renderTextInput('reference2Name')}
            </FormCell>

            <FormCell id="reference1Phone" label="Phone of Person 1">
              {renderTextInput('reference1Phone', { type: 'tel' })}
            </FormCell>

            <FormCell id="reference2Phone" label="Phone of Person 2">
              {renderTextInput('reference2Phone', { type: 'tel' })}
            </FormCell>
          </div>
        </section>
      </div>
    </form>
  );
}
