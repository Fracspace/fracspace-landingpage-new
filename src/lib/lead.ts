export type LeadStep = "1" | "2" | "done";

export interface LeadFormValues {
  name: string;
  phone: string;
  email: string;
  city: string;
  budget: string;
  interestedProperty: string;
  timeline: string;
}

export type LeadField = keyof LeadFormValues;
export type LeadFormErrors = Partial<Record<LeadField, string>>;

export interface LeadPayload {
  id?: string;
  token?: string;
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  budget?: string;
  interestedProperty?: string;
  timeline?: string;
  source?: "investments-landing";
}

export const BUDGET_LABELS: Record<string, string> = {
  "10-15L": "₹10–15 Lakhs",
  "15-25L": "₹15–25 Lakhs",
  "25-50L": "₹25–50 Lakhs",
  "50L-1Cr": "₹50 Lakhs–₹1 Crore",
  "1Cr+": "Above ₹1 Crore",
};

export function normalizeIndianPhone(raw: string): string {
  return String(raw || "")
    .replace(/\D/g, "")
    .replace(/^91(?=\d{10})/, "")
    .slice(0, 10);
}

export function formatIndianPhone(phone: string): string {
  return phone && phone.length === 10
    ? `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
    : "";
}

export function validateLeadFields(
  fields: LeadField[],
  values: LeadFormValues
): LeadFormErrors {
  const errors: LeadFormErrors = {};

  for (const field of fields) {
    const v = String(values[field] || "").trim();

    if (field === "name") {
      if (!v) {
        errors.name = "Please enter your full name.";
      } else if (v.length < 2 || !/^[A-Za-zÀ-ɏऀ-ॿ .'-]+$/.test(v)) {
        errors.name = "Please use letters only for your name.";
      }
    } else if (field === "phone") {
      if (!v) {
        errors.phone = "Please enter your mobile number.";
      } else if (!/^[6-9]\d{9}$/.test(v)) {
        errors.phone = "Enter a valid 10-digit Indian mobile number.";
      }
    } else if (field === "email") {
      if (!v) {
        errors.email = "Please enter your email address.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        errors.email = "Enter a valid email address, e.g. name@domain.com.";
      }
    } else if (field === "city") {
      if (!v) {
        errors.city = "Please enter your city.";
      } else if (v.length < 2) {
        errors.city = "Please enter a valid city name.";
      }
    } else if (field === "budget" && !v) {
      errors.budget = "Please choose your investment budget.";
    } else if (field === "interestedProperty" && !v) {
      errors.interestedProperty = "Please choose a property.";
    } else if (field === "timeline" && !v) {
      errors.timeline = "Please tell us when you plan to invest.";
    }
  }

  return errors;
}

function formatOtpPhoneNumber(phone: string): string {
  const raw = String(phone || "").trim();
  const cleanDigits = raw.replace(/\D/g, "");
  return raw.startsWith("+")
    ? raw
    : cleanDigits.length === 10
      ? `+91${cleanDigits}`
      : `+${cleanDigits}`;
}

export async function sendPhoneOtp(
  phone: string
): Promise<{ ok: boolean; message?: string }> {
  const res = await fetch("/api/otp/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      phoneNumber: formatOtpPhoneNumber(phone),
      smsCountry: true,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || data?.success === false) {
    throw new Error(
      data?.message || "Failed to send OTP. Please check the phone number."
    );
  }

  return { ok: true, message: data?.message };
}

export async function verifyPhoneOtp(
  phone: string,
  otpCode: string
): Promise<{ verified: boolean; message?: string }> {
  const res = await fetch("/api/otp/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      phoneNumber: formatOtpPhoneNumber(phone),
      otp: otpCode ? String(otpCode).trim() : "",
      smsCountry: true,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || data?.success === false || data?.verified === false) {
    return {
      verified: false,
      message: data?.message || "Invalid OTP. Please try again.",
    };
  }

  return { verified: true, message: data?.message };
}

export interface LeadSubmitResponse {
  success: boolean;
  message?: string;
  data?: { id: string; token?: string };
}

export async function submitLead(
  payload: LeadPayload
): Promise<LeadSubmitResponse> {
  const res = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });

  const data: LeadSubmitResponse | null = await res.json().catch(() => null);
  if (!res.ok || data?.success === false) {
    throw new Error(
      data?.message || "Something went wrong. Please try again in a moment."
    );
  }

  return data ?? { success: true };
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Hook point: forwards to GTM's dataLayer when the page has one.
 */
export function trackLeadEvent(
  event: string,
  data: Record<string, unknown>
): void {
  try {
    if (typeof window !== "undefined" && window.dataLayer?.push) {
      window.dataLayer.push({ event, ...data });
    }
  } catch {
    // Ignore analytics errors
  }
}
