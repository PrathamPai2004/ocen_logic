import type { CreateAccountFormValues } from '../types/crm';

export const ACCOUNT_OWNER_OPTIONS = [
  'Pratham',
  'Ananya Sharma',
  'Rohan Verma',
  'Sneha Kulkarni',
  'Vikram Nair',
];

export const SOURCE_OPTIONS = [
  'Anchor Referral',
  'Direct Field Visit',
  'Partner Portal',
  'Inbound Web',
  'Cold Call',
];

export const SOURCE_TYPE_OPTIONS = [
  'Distributor',
  'Retailer',
  'Channel Partner',
  'Direct Merchant',
];

export const ACCOUNT_STATUS_OPTIONS = [
  'Yet to be dialed',
  'Contacted',
  'Qualified',
  'Follow-up Scheduled',
  'On Hold',
];

export const ACCOUNT_STAGE_OPTIONS = [
  'Initial Pitch',
  'Document Collection',
  'Credit Assessment',
  'Sanctioned',
  'Disbursed',
];

export const DEAL_TASK_STATUS_OPTIONS = [
  'Pending',
  'In Progress',
  'Completed',
  'Overdue',
];

export const BUSINESS_STATUS_OPTIONS = [
  'Active',
  'Newly Registered',
  'Seasonal',
  'Under Review',
];

export const PHONE_EMAIL_STATUS_OPTIONS = [
  'Verified',
  'Phone Verified',
  'Email Verified',
  'Pending Verification',
  'Unreachable',
];

export const PRIORITY_ACCOUNT_OPTIONS = ['High', 'Medium', 'Normal'];

export const LANGUAGE_OPTIONS = [
  'English',
  'Hindi',
  'Marathi',
  'Kannada',
  'Tamil',
  'Telugu',
  'Gujarati',
];

export const PROFILE_TYPE_OPTIONS = [
  'Proprietor',
  'Partner',
  'Director',
  'Authorized Signatory',
];

export const TYPE_OF_BUSINESS_OPTIONS = [
  'CPD',
  'Retail Trade',
  'Wholesale Distribution',
  'Manufacturing',
  'Logistics & Services',
];

export const BUSINESS_REGISTRATION_OPTIONS = [
  'Sole Proprietorship',
  'Partnership Firm',
  'Private Limited',
  'LLP',
  'Unregistered',
];

export const DIVISION_OPTIONS = [
  'Working Capital',
  'Supply Chain Finance',
  'Merchant Term Loan',
  'Invoice Discounting',
];

export const OWNERSHIP_OPTIONS = ['Owned', 'Rented', 'Leased', 'Family Owned'];

export const RELATIONSHIP_OPTIONS = [
  'Spouse',
  'Parent',
  'Sibling',
  'Business Partner',
  'Child',
];

export const STATE_OPTIONS = [
  'Maharashtra',
  'Karnataka',
  'Delhi',
  'Gujarat',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Rajasthan',
];

export const CITY_OPTIONS = [
  'Mumbai',
  'Pune',
  'Bengaluru',
  'New Delhi',
  'Ahmedabad',
  'Chennai',
  'Hyderabad',
  'Jaipur',
];

export function createInitialAccountFormValues(): CreateAccountFormValues {
  return {
    accountName: '',
    callBackDateTime: '',
    accountOwner: '',
    accountStatus: 'Yet to be dialed',
    source: '',
    accountStage: 'Initial Pitch',
    sourceType: '',
    businessStatus: '',
    sourceDate: '',
    phoneEmailStatus: '',
    sourceDescription: '',
    priorityAccount: '',
    distributorCode: '',

    firstName: '',
    lastName: '',
    phoneNo: '',
    mothersName: '',
    email: '',
    preferredLanguageSupport: '',
    profileType: '',

    businessVintage: '',
    typeOfBusiness: '',
    businessRegistrationType: '',
    division: '',
    suppliers: '',
    pan: '',
    businessDescription: '',

    businessStreet: '',
    businessCity: '',
    businessState: '',
    businessCountry: 'India',
    businessPincode: '',
    businessYearsResiding: '',
    businessLocationGps: '',
    businessPremiseOwnership: '',

    applicantStreet: '',
    applicantPincode: '',
    applicantState: '',
    applicantYearsResiding: '',
    applicantCity: '',
    applicantResidenceOwnership: '',
    applicantCountry: 'India',
    applicantLocationGps: '',

    coApplicantName: '',
    coApplicantCity: '',
    coApplicantPhone: '',
    coApplicantCountry: 'India',
    coApplicantRelationship: '',
    coApplicantPincode: '',
    coApplicantEmail: '',
    coApplicantYearsResiding: '',
    coApplicantStreet: '',
    coApplicantResidenceOwnership: '',
    coApplicantState: '',
    coApplicantLocationGps: '',

    reference1Name: '',
    reference2Name: '',
    reference1Phone: '',
    reference2Phone: '',
  };
}
