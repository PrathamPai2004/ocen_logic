export interface CreateAccountFormValues {
  // Account Details
  accountName: string;
  callBackDateTime: string;
  accountOwner: string;
  accountStatus: string;
  source: string;
  accountStage: string;
  sourceType: string;
  businessStatus: string;
  sourceDate: string;
  phoneEmailStatus: string;
  sourceDescription: string;
  priorityAccount: string;
  distributorCode: string;

  // Customer Basic Details
  firstName: string;
  lastName: string;
  phoneNo: string;
  mothersName: string;
  email: string;
  preferredLanguageSupport: string;
  profileType: string;

  // Customer Business Details
  businessVintage: string;
  typeOfBusiness: string;
  businessRegistrationType: string;
  division: string;
  suppliers: string;
  pan: string;
  businessDescription: string;

  // Address Information of Business Premise
  businessStreet: string;
  businessCity: string;
  businessState: string;
  businessCountry: string;
  businessPincode: string;
  businessYearsResiding: string;
  businessLocationGps: string;
  businessPremiseOwnership: string;

  // Address Information of Residence - Applicant
  applicantStreet: string;
  applicantPincode: string;
  applicantState: string;
  applicantYearsResiding: string;
  applicantCity: string;
  applicantResidenceOwnership: string;
  applicantCountry: string;
  applicantLocationGps: string;

  // Address Information of Residence - Co Applicant
  coApplicantName: string;
  coApplicantCity: string;
  coApplicantPhone: string;
  coApplicantCountry: string;
  coApplicantRelationship: string;
  coApplicantPincode: string;
  coApplicantEmail: string;
  coApplicantYearsResiding: string;
  coApplicantStreet: string;
  coApplicantResidenceOwnership: string;
  coApplicantState: string;
  coApplicantLocationGps: string;

  // References From Customer
  reference1Name: string;
  reference2Name: string;
  reference1Phone: string;
  reference2Phone: string;
}

export type CreateAccountField = keyof CreateAccountFormValues;

export type CreateAccountErrors = Partial<Record<CreateAccountField, string>>;

export interface AccountRecord {
  id: string;
  accountName: string;
  industry: string;
  accountOwner: string;
  accountStatus: string;
  daysInStatus: number;
  accountStage: string;
  source: string;
  sourceType: string;
  businessStatus: string;
  priorityAccount: string;
  customerName: string;
  phoneNo: string;
  email: string;
  city: string;
  state: string;
  pan: string;
  createdAt: string;
}

export interface ContactRecord {
  id: string;
  fullName: string;
  accountName: string;
  email: string;
  phoneNo: string;
  profileType: string;
  preferredLanguage: string;
  city: string;
  owner: string;
  status: string;
}

export interface DealRecord {
  id: string;
  dealName: string;
  accountName: string;
  owner: string;
  stage: string;
  amount: string;
  closingDate: string;
  status: string;
  priority: string;
}

export interface DealTaskRecord {
  id: string;
  taskTitle: string;
  dealName: string;
  assignedTo: string;
  dueDate: string;
  priority: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Overdue';
}
