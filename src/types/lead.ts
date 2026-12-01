export type StepState = "1" | "2" | "done";

export type LeadField =
  | "name"
  | "phone"
  | "email"
  | "budget"
  | "city"
  | "timeline";

export interface LeadFormValues {
  name: string;
  phone: string;
  email: string;
  budget: string;
  city: string;
  timeline: string;
}

export type LeadErrors = Partial<Record<LeadField, string>>;

export interface LeadPayload {
  name: string;
  phone: string;
  email: string;
  budget: string;
  city: string;
  timeline: string;
  source: "investments-landing";
}

export const BUDGET_LABELS: Record<string, string> = {
  "10-15L": "₹10–15 Lakhs",
  "15-25L": "₹15–25 Lakhs",
  "25-50L": "₹25–50 Lakhs",
  "50L-1Cr": "₹50 Lakhs–₹1 Crore",
  "1Cr+": "Above ₹1 Crore",
};

export const BUDGET_OPTIONS = [
  { value: "10-15L", label: "₹10–15 Lakhs" },
  { value: "15-25L", label: "₹15–25 Lakhs" },
  { value: "25-50L", label: "₹25–50 Lakhs" },
  { value: "50L-1Cr", label: "₹50 Lakhs–₹1 Crore" },
  { value: "1Cr+", label: "Above ₹1 Crore" },
] as const;

export const FRACSPACE_DESTINATIONS = [
  "Bengaluru",
  "Udupi · Manipal",
  "Alleppey",
] as const;

export const OTHER_DESTINATIONS = [
  "Goa",
  "Coorg",
  "Munnar",
  "Wayanad",
  "Ooty",
  "Lonavala",
  "Rishikesh",
] as const;

export const TIMELINE_OPTIONS = [
  "Immediately",
  "Within 1 Month",
  "Within 3 Months",
  "Within 6 Months",
  "Just Exploring",
] as const;
