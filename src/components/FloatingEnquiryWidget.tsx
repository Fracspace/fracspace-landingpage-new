"use client";

import { useState, type FormEvent } from "react";
import {
  BUDGET_LABELS,
  formatIndianPhone,
  type FeaturedProperty,
  type LeadField,
  type LeadFormErrors,
  type LeadFormValues,
  type LeadStep,
} from "@/lib/lead";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
} from "./Icons";

interface FloatingEnquiryWidgetProps {
  visible: boolean;
  step: LeadStep;
  submitting: boolean;
  values: LeadFormValues;
  errors: LeadFormErrors;
  properties: FeaturedProperty[];
  consent: boolean;
  consentError: string;
  onFieldChange: (field: LeadField, value: string) => void;
  onConsentChange: (checked: boolean) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function FloatingEnquiryWidget({
  visible,
  step,
  submitting,
  values,
  errors,
  properties,
  consent,
  consentError,
  onFieldChange,
  onConsentChange,
  onSubmit,
}: FloatingEnquiryWidgetProps) {
  const [open, setOpen] = useState(false);

  if (!visible && !open) return null;
  if (step === "done" && !open) return null;

  const firstName = values.name.trim().split(/\s+/)[0] || "";
  const phoneFormatted = formatIndianPhone(values.phone);
  const thanksLine = firstName ? `Thank you, ${firstName}.` : "Thank you.";
  const callLine = phoneFormatted ? `on ${phoneFormatted}` : "shortly";
  const isDone = step === "done";

  return (
    <div className="fs-float-wrap">
      {!open ? (
        <button
          type="button"
          className="fs-float-pill"
          onClick={() => setOpen(true)}
          aria-expanded={false}
        >
          <span className="fs-float-badge">2/2</span>
          <span>Complete Your Enquiry</span>
          <ArrowRightIcon size={16} />
        </button>
      ) : (
        <div
          className="fs-card fs-float-card"
          role="dialog"
          aria-label="Complete your investment enquiry"
        >
          {!isDone ? (
            <form noValidate onSubmit={onSubmit}>
              <div className="fs-steprow">
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  Step 2 of 2
                  <span className="fs-bar" aria-hidden="true">
                    <span style={{ width: "100%" }} />
                  </span>
                </span>
                <button
                  type="button"
                  className="fs-float-close"
                  onClick={() => setOpen(false)}
                  aria-label="Minimize enquiry form"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="fs-fields">
                <div className="fs-field">
                  <label className="fs-label" htmlFor="fs-float-email">
                    Email Address
                  </label>
                  <input
                    id="fs-float-email"
                    className={`fs-input ${errors.email ? "is-err" : ""}`}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => onFieldChange("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby="fs-float-email-err"
                    required
                  />
                  {errors.email && (
                    <p id="fs-float-email-err" className="fs-err" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="fs-field">
                  <label className="fs-label" htmlFor="fs-float-city">
                    Your City
                  </label>
                  <input
                    id="fs-float-city"
                    className={`fs-input ${errors.city ? "is-err" : ""}`}
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="e.g. Hyderabad"
                    value={values.city}
                    onChange={(e) => onFieldChange("city", e.target.value)}
                    aria-invalid={!!errors.city}
                    aria-describedby="fs-float-city-err"
                    required
                  />
                  {errors.city && (
                    <p id="fs-float-city-err" className="fs-err" role="alert">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="fs-field">
                  <label className="fs-label" htmlFor="fs-float-budget">
                    Investment Budget
                  </label>
                  <div className="fs-select">
                    <select
                      id="fs-float-budget"
                      className={`fs-input ${errors.budget ? "is-err " : ""}${
                        values.budget ? "" : "is-empty"
                      }`}
                      name="budget"
                      value={values.budget}
                      onChange={(e) => onFieldChange("budget", e.target.value)}
                      aria-invalid={!!errors.budget}
                      aria-describedby="fs-float-budget-err"
                      required
                    >
                      <option value="" disabled>
                        Select a range
                      </option>
                      <option value="10-15L">₹10–15 Lakhs</option>
                      <option value="15-25L">₹15–25 Lakhs</option>
                      <option value="25-50L">₹25–50 Lakhs</option>
                      <option value="50L-1Cr">₹50 Lakhs–₹1 Crore</option>
                      <option value="1Cr+">Above ₹1 Crore</option>
                    </select>
                    <ChevronDownIcon size={14} strokeWidth={2} />
                  </div>
                  {errors.budget && (
                    <p id="fs-float-budget-err" className="fs-err" role="alert">
                      {errors.budget}
                    </p>
                  )}
                </div>

                <div className="fs-field">
                  <label className="fs-label" htmlFor="fs-float-property">
                    Preferred Property
                  </label>
                  <div className="fs-select">
                    <select
                      id="fs-float-property"
                      className={`fs-input ${
                        errors.interestedProperty ? "is-err " : ""
                      }${values.interestedProperty ? "" : "is-empty"}`}
                      name="interestedProperty"
                      value={values.interestedProperty}
                      onChange={(e) =>
                        onFieldChange("interestedProperty", e.target.value)
                      }
                      aria-invalid={!!errors.interestedProperty}
                      aria-describedby="fs-float-property-err"
                      required
                    >
                      <option value="" disabled>
                        Select a property
                      </option>
                      {properties.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Open to all properties">
                        Open to all properties
                      </option>
                    </select>
                    <ChevronDownIcon size={14} strokeWidth={2} />
                  </div>
                  {errors.interestedProperty && (
                    <p
                      id="fs-float-property-err"
                      className="fs-err"
                      role="alert"
                    >
                      {errors.interestedProperty}
                    </p>
                  )}
                </div>

                <div className="fs-field">
                  <label className="fs-label" htmlFor="fs-float-time">
                    When are you planning to invest?
                  </label>
                  <div className="fs-select">
                    <select
                      id="fs-float-time"
                      className={`fs-input ${errors.timeline ? "is-err " : ""}${
                        values.timeline ? "" : "is-empty"
                      }`}
                      name="timeline"
                      value={values.timeline}
                      onChange={(e) => onFieldChange("timeline", e.target.value)}
                      aria-invalid={!!errors.timeline}
                      aria-describedby="fs-float-time-err"
                      required
                    >
                      <option value="" disabled>
                        Select a timeline
                      </option>
                      <option value="Within 1 Month">Within 1 Month</option>
                      <option value="Within 3 Months">Within 3 Months</option>
                      <option value="Within 6 Months">Within 6 Months</option>
                      <option value="Just Exploring">Just Exploring</option>
                    </select>
                    <ChevronDownIcon size={14} strokeWidth={2} />
                  </div>
                  {errors.timeline && (
                    <p id="fs-float-time-err" className="fs-err" role="alert">
                      {errors.timeline}
                    </p>
                  )}
                </div>

                <div className="fs-field">
                  <label className="fs-consent" htmlFor="fs-float-consent">
                    <input
                      id="fs-float-consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => onConsentChange(e.target.checked)}
                      aria-invalid={!!consentError}
                      aria-describedby="fs-float-consent-err"
                      required
                    />
                    <span>
                      I agree to Fracspace using my details to contact me about
                      this enquiry, as per the{" "}
                      <a
                        href="https://www.fracspace.com/privacypolicy/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                  {consentError && (
                    <p
                      id="fs-float-consent-err"
                      className="fs-err"
                      role="alert"
                    >
                      {consentError}
                    </p>
                  )}
                </div>
              </div>

              <button
                className="fs-btn"
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
              >
                {submitting ? "Submitting…" : "Submit Enquiry"}
                <ArrowRightIcon />
              </button>
              <p className="fs-privacy">
                An advisor will reach out within 24 hours. No spam, ever.
              </p>
            </form>
          ) : (
            <div role="status" aria-live="polite">
              <div className="fs-steprow">
                <span>Enquiry received</span>
                <button
                  type="button"
                  className="fs-float-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close confirmation"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="fs-ok" aria-hidden="true">
                <CheckIcon size={24} />
              </div>
              <h2
                className="fs-card-h fs-display"
                style={{ marginTop: "18px", fontSize: "26px" }}
              >
                {thanksLine}
              </h2>
              <p className="fs-card-sub" style={{ marginBottom: 0 }}>
                Your enquiry has been received. A Fracspace investment advisor
                will call you {callLine} within 24 hours.
              </p>
              <dl className="fs-summary">
                <div>
                  <dt>City</dt>
                  <dd>{values.city || "—"}</dd>
                </div>
                <div>
                  <dt>Budget</dt>
                  <dd>{BUDGET_LABELS[values.budget] || "—"}</dd>
                </div>
                <div>
                  <dt>Property</dt>
                  <dd>{values.interestedProperty || "—"}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{values.timeline || "—"}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
