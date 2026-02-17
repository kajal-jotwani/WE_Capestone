import { UserProfile, Scheme, EligibilityResult, SchemeStatus } from "./types";

export const evaluateEligibility = (profile: UserProfile, scheme: Scheme): EligibilityResult => {
  const missing: string[] = [];
  const reasons: string[] = [];

  // Age Check
  if (profile.age < scheme.minAge) {
    missing.push(`Minimum age required is ${scheme.minAge}`);
  } else if (profile.age > scheme.maxAge) {
    missing.push(`Maximum age allowed is ${scheme.maxAge}`);
  }

  // Income Check
  if (profile.income > scheme.incomeCeiling) {
    missing.push(`Annual income must be below ₹${scheme.incomeCeiling.toLocaleString()}`);
  }

  // State Check
  if (scheme.state !== "National" && scheme.state !== profile.state) {
    missing.push(`Scheme is only available in ${scheme.state}`);
  }

  // Category Check
  if (!scheme.eligibleCategories.includes(profile.category)) {
    missing.push(`Not available for ${profile.category} category`);
  }

  let status: SchemeStatus = "ELIGIBLE";
  if (missing.length >= 2) {
    status = "NOT_ELIGIBLE";
  } else if (missing.length === 1) {
    status = "PARTIAL";
  }

  return { status, missing, reasons };
};
