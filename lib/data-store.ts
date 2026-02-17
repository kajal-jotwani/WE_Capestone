import { Scheme, UserProfile } from "./types";

export const MOCK_SCHEMES: Scheme[] = [
  {
    id: "1",
    name: "PM Kisan Samman Nidhi",
    category: "Agriculture",
    description: "Income support of ₹6,000 per year in three equal installments to all landholding farmer families.",
    benefits: "₹6,000 yearly direct benefit transfer",
    state: "National",
    minAge: 18,
    maxAge: 100,
    incomeCeiling: 200000,
    eligibleCategories: ["OBC", "SC", "ST", "General"],
    documents: ["Aadhaar Card", "Land Ownership Papers", "Bank Passbook"]
  },
  {
    id: "2",
    name: "Post-Matric Scholarship",
    category: "Education",
    description: "Financial assistance to students belonging to scheduled castes for pursuing post-matriculation courses.",
    benefits: "Tuition fee waiver and monthly maintenance allowance",
    state: "Karnataka",
    minAge: 16,
    maxAge: 35,
    incomeCeiling: 250000,
    eligibleCategories: ["SC", "ST"],
    documents: ["Caste Certificate", "Income Certificate", "Marksheet"]
  },
  {
    id: "3",
    name: "Ayushman Bharat (PM-JAY)",
    category: "Healthcare",
    description: "World's largest health insurance scheme providing a cover of ₹5 lakhs per family per year.",
    benefits: "₹5 Lakh health coverage per family",
    state: "National",
    minAge: 0,
    maxAge: 100,
    incomeCeiling: 150000,
    eligibleCategories: ["OBC", "SC", "ST", "General"],
    documents: ["Aadhaar Card", "Ration Card"]
  },
  {
    id: "4",
    name: "Startup India Seed Fund",
    category: "Business",
    description: "Financial assistance to startups for proof of concept, prototype development, and product trials.",
    benefits: "Grants up to ₹20 Lakhs and Debt up to ₹50 Lakhs",
    state: "National",
    minAge: 18,
    maxAge: 60,
    incomeCeiling: 10000000,
    eligibleCategories: ["General", "OBC", "SC", "ST"],
    documents: ["DPIIT Recognition", "Business Plan"]
  }
];

export const DEFAULT_USER: UserProfile = {
  age: 24,
  income: 180000,
  state: "Karnataka",
  category: "General",
  occupation: "Self-Employed"
};
