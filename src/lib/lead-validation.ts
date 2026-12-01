import type { LeadErrors, LeadField, LeadFormValues, LeadPayload } from "@/types/lead";

export function sanitizePhoneInput(raw: string): string {
  return String(raw || "")
    .replace(/\D/g, "")
    .replace(/^91(?=\d{10})/, "")
    .slice(0, 10);
}

export function formatIndianPhone(phone: string): string {
  if (phone && phone.length === 10) {
    return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  return "";
}

export function validateLeadFields(
  fields: LeadField[],
  values: LeadFormValues,
): LeadErrors {
  const errors: LeadErrors = {};
  for (const field of fields) {
    const v = String(values[field] || "").trim();
    if (field === "name") {
      if (!v) errors.name = "Please enter your full name.";
      else if (v.length < 2 || !/^[A-Za-zÀ-ɏऀ-ॿ .'-]+$/.test(v)) {
        errors.name = "Please use letters only for your name.";
      }
    }
    if (field === "phone") {
      if (!v) errors.phone = "Please enter your mobile number.";
      else if (!/^[6-9]\d{9}$/.test(v)) {
        errors.phone = "Enter a valid 10-digit Indian mobile number.";
      }
    }
    if (field === "email") {
      if (!v) errors.email = "Please enter your email address.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        errors.email = "Enter a valid email address, e.g. name@domain.com.";
      }
    }
    if (field === "budget" && !v) {
      errors.budget = "Please choose your investment budget.";
    }
    if (field === "city" && !v) {
      errors.city = "Please choose a preferred city.";
    }
    if (field === "timeline" && !v) {
      errors.timeline = "Please tell us when you plan to invest.";
    }
  }
  return errors;
}

export async function submitLead(payload: LeadPayload): Promise<LeadPayload> {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Lead submission failed");
  }
  return payload;
}

export function trackLeadEvent(
  event: string,
  data: Record<string, unknown>,
): void {
  try {
    const win = window as unknown as {
      dataLayer?: { push?: (item: Record<string, unknown>) => void };
    };
    if (win.dataLayer && typeof win.dataLayer.push === "function") {
      win.dataLayer.push({ event, ...data });
    }
  } catch {
    // Ignore GTM errors when dataLayer is absent
  }
}
