"use client";

import type { FormEvent, RefObject } from "react";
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
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
} from "./Icons";

interface HeroStage2Props {
  active: boolean;
  step: LeadStep;
  submitting: boolean;
  values: LeadFormValues;
  errors: LeadFormErrors;
  properties: FeaturedProperty[];
  consent: boolean;
  consentError: string;
  emailRef: RefObject<HTMLInputElement | null>;
  cityRef: RefObject<HTMLInputElement | null>;
  budgetRef: RefObject<HTMLSelectElement | null>;
  propertyRef: RefObject<HTMLSelectElement | null>;
  timeRef: RefObject<HTMLSelectElement | null>;
  consentRef: RefObject<HTMLInputElement | null>;
  doneRef: RefObject<HTMLHeadingElement | null>;
  onFieldChange: (field: LeadField, value: string) => void;
  onConsentChange: (checked: boolean) => void;
  onBack: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function HeroStage2({
  active,
  step,
  submitting,
  values,
  errors,
  properties,
  consent,
  consentError,
  emailRef,
  cityRef,
  budgetRef,
  propertyRef,
  timeRef,
  consentRef,
  doneRef,
  onFieldChange,
  onConsentChange,
  onBack,
  onSubmit,
}: HeroStage2Props) {
  const isDone = step === "done";
  const firstName = values.name.trim().split(/\s+/)[0] || "";
  const phoneFmt = formatIndianPhone(values.phone);

  const greeting = firstName
    ? `Thank you, ${firstName} · One last step`
    : "One last step";
  const thanksLine = firstName ? `Thank you, ${firstName}.` : "Thank you.";
  const callLine = phoneFmt ? `on ${phoneFmt}` : "shortly";
  const cardEyebrow = isDone ? "What happens next" : "Your dedicated advisor";
  const cardTitle = isDone
    ? "A personal walkthrough of matched properties."
    : firstName
      ? `Welcome, ${firstName}.`
      : "Welcome to Fracspace.";
  const cardBody = isDone
    ? "Expect a call from your advisor, followed by a curated shortlist by email."
    : `Your preferences help us shortlist holiday homes that suit your budget, destination and timeline.${phoneFmt ? ` We will call you on ${phoneFmt}.` : ""
    }`;

  return (
    <section
      className={`fs-stage fs-s2 ${active ? "fs-on" : "fs-off"}`}
      aria-labelledby="fs-s2-title"
    >
      <img
        className="fs-bg s2-bg"
        src="/assets/ee7a9eee61136e1d8de60939288c6548.jpg"
        alt=""
        decoding="async"
      />
      <div className="fs-shade s2-shade" aria-hidden="true" />
      <div className="fs-wrap">
        <div className="fs-body">
          <div className="fs-copy">
            <p className="fs-eyebrow s2-eyebrow fs-rise d1">
              {greeting}
            </p>
            <h1 id="fs-s2-title" className="s2-h1 fs-display fs-rise d2">
              Let&apos;s Find the Right Investment <em>for You.</em>
            </h1>
            <p className="fs-desc s2-desc fs-rise d3">
              Tell us a little more about your investment preferences. Our team
              will help you explore opportunities that align with your goals.
            </p>
            <div className="s2-note fs-rise d4">
              <p
                style={{
                  margin: "0 0 6px",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#C3CAF5",
                }}
              >
                {cardEyebrow}
              </p>
              <p
                className="fs-display"
                style={{
                  margin: 0,
                  fontSize: "22px",
                  lineHeight: 1.2,
                  color: "#F8F9FE",
                }}
              >
                {cardTitle}
              </p>
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: "14px",
                  fontWeight: 300,
                  lineHeight: 1.6,
                  color: "rgba(248,249,254,0.82)",
                }}
              >
                {cardBody}
              </p>
            </div>
          </div>

          <div className="fs-card s2-card fs-rise d2">
            {!isDone ? (
              <form
                noValidate
                onSubmit={onSubmit}
                aria-labelledby="fs-s2-title"
              >
                <div className="fs-steprow">
                  <button className="fs-back" type="button" onClick={onBack}>
                    <ArrowLeftIcon />
                    Back
                  </button>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    Step 2 of 2
                    <span className="fs-bar" aria-hidden="true">
                      <span style={{ width: "100%" }} />
                    </span>
                  </span>
                </div>

                <div className="fs-fields">
                  <div className="fs-field">
                    <label className="fs-label" htmlFor="fs-email">
                      Email Address
                    </label>
                    <input
                      id="fs-email"
                      ref={emailRef}
                      className={`fs-input ${errors.email ? "is-err" : ""}`}
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => onFieldChange("email", e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby="fs-email-err"
                      required
                    />
                    {errors.email && (
                      <p id="fs-email-err" className="fs-err" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="fs-field">
                    <label className="fs-label" htmlFor="fs-city">
                      Your City
                    </label>
                    <input
                      id="fs-city"
                      ref={cityRef}
                      className={`fs-input ${errors.city ? "is-err" : ""}`}
                      type="text"
                      name="city"
                      autoComplete="address-level2"
                      placeholder="e.g. Hyderabad"
                      value={values.city}
                      onChange={(e) => onFieldChange("city", e.target.value)}
                      aria-invalid={!!errors.city}
                      aria-describedby="fs-city-err"
                      required
                    />
                    {errors.city && (
                      <p id="fs-city-err" className="fs-err" role="alert">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div className="fs-field">
                    <label className="fs-label" htmlFor="fs-budget">
                      Investment Budget
                    </label>
                    <div className="fs-select">
                      <select
                        id="fs-budget"
                        ref={budgetRef}
                        className={`fs-input ${errors.budget ? "is-err " : ""
                          }${values.budget ? "" : "is-empty"}`}
                        name="budget"
                        value={values.budget}
                        onChange={(e) =>
                          onFieldChange("budget", e.target.value)
                        }
                        aria-invalid={!!errors.budget}
                        aria-describedby="fs-budget-err"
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
                      <p id="fs-budget-err" className="fs-err" role="alert">
                        {errors.budget}
                      </p>
                    )}
                  </div>

                  <div className="fs-field">
                    <label className="fs-label" htmlFor="fs-property">
                      Preferred Property
                    </label>
                    <div className="fs-select">
                      <select
                        id="fs-property"
                        ref={propertyRef}
                        className={`fs-input ${
                          errors.interestedProperty ? "is-err " : ""
                        }${values.interestedProperty ? "" : "is-empty"}`}
                        name="interestedProperty"
                        value={values.interestedProperty}
                        onChange={(e) =>
                          onFieldChange("interestedProperty", e.target.value)
                        }
                        aria-invalid={!!errors.interestedProperty}
                        aria-describedby="fs-property-err"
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
                      <p id="fs-property-err" className="fs-err" role="alert">
                        {errors.interestedProperty}
                      </p>
                    )}
                  </div>

                  <div className="fs-field">
                    <label className="fs-label" htmlFor="fs-time">
                      When are you planning to invest?
                    </label>
                    <div className="fs-select">
                      <select
                        id="fs-time"
                        ref={timeRef}
                        className={`fs-input ${errors.timeline ? "is-err " : ""
                          }${values.timeline ? "" : "is-empty"}`}
                        name="timeline"
                        value={values.timeline}
                        onChange={(e) =>
                          onFieldChange("timeline", e.target.value)
                        }
                        aria-invalid={!!errors.timeline}
                        aria-describedby="fs-time-err"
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
                      <p id="fs-time-err" className="fs-err" role="alert">
                        {errors.timeline}
                      </p>
                    )}
                  </div>

                  <div className="fs-field">
                    <label className="fs-consent" htmlFor="fs-s2-consent">
                      <input
                        id="fs-s2-consent"
                        ref={consentRef}
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => onConsentChange(e.target.checked)}
                        aria-invalid={!!consentError}
                        aria-describedby="fs-s2-consent-err"
                        required
                      />
                      <span>
                        I agree to Fracspace using my details to contact me
                        about this enquiry, as per the{" "}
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
                        id="fs-s2-consent-err"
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
                <div className="fs-ok" aria-hidden="true">
                  <CheckIcon size={24} />
                </div>
                <h2
                  ref={doneRef}
                  className="fs-card-h fs-display"
                  tabIndex={-1}
                  style={{
                    marginTop: "18px",
                    fontSize: "28px",
                    outline: "none",
                  }}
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
        </div>
      </div>
    </section>
  );
}
