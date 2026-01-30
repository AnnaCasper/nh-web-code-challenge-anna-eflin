export interface Clinician {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface Lab {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface ClinicianDistance {
  suggestedClinician: string;
  distance: number;
  suggestedLab?: string;
}

export type Geocode = { lat: number; lng: number };
