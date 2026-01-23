export interface Clinician {
  name: string;
  address: string;
}

export interface Lab {
  name: string;
  address: string;
}

export interface ClinicianDistance {
  suggestedClinician: string;
  distance: number;
  suggestedLab?: string;
}
