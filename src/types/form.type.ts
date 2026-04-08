export interface DocumentType {
  fileName: string;
  fileType: string;
  file: FileList;
}

export interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  dob: string;

  resStreet1: string;
  resStreet2: string;

  sameAsResidential: boolean;

  perStreet1: string;
  perStreet2: string;

  documents: DocumentType[];
}