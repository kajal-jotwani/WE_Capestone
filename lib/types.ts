export type SchemeStatus = "ELIGIBLE" | "PARTIAL" | "NOT_ELIGIBLE";

export interface Scheme {
  id: string;
  name: string;
  category: string;
  description: string;
  benefits: string;
  state: string;
  minAge: number;
  maxAge: number;
  incomeCeiling: number;
  eligibleCategories: string[];
  documents: string[];
}

export interface UserProfile {
  age: number;
  income: number;
  state: string;
  category: string;
  occupation: string;
}

export interface EligibilityResult {
  status: SchemeStatus;
  missing: string[];
  reasons: string[];
}
