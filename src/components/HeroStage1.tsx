"use client";

import type { FormEvent, RefObject } from "react";
import type { LeadFormErrors, LeadFormValues } from "@/lib/lead";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  HomeTrustIcon,
  LockIcon,
  PieTrustIcon,
  ShieldTrustIcon,
} from "./Icons";

interface HeroStage1Props {
  active: boolean;
  mobileOpen: boolean;
  values: LeadFormValues;
  errors: LeadFormErrors;
  otp: string;
  otpError: string;
  otpSent: boolean;
  otpSending: boolean;
  otpVerifying: boolean;
  phoneVerified: boolean;
  resendSeconds: number;
  consent: boolean;
  consentError: string;
  nameRef: RefObject<HTMLInputElement | null>;
  phoneRef: RefObject<HTMLInputElement | null>;
  otpRef: RefObject<HTMLInputElement | null>;
  consentRef: RefObject<HTMLInputElement | null>;
  revealRef: RefObject<HTMLButtonElement | null>;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onOtpChange: (value: string) => void;
  onConsentChange: (checked: boolean) => void;
  onSendOtp: () => void;
  onVerifyOtp: () => void;
  onResetPhoneVerification: () => void;
  onNext: (e: FormEvent<HTMLFormElement>) => void;
  onRevealMobileForm: () => void;
  onHideMobileForm: () => void;
}

export function HeroStage1({
  active,
  mobileOpen,
  values,
  errors,
  otp,
  otpError,
  otpSent,
  otpSending,
  otpVerifying,
  phoneVerified,
  resendSeconds,
  consent,
  consentError,
  nameRef,
  phoneRef,
  otpRef,
  consentRef,
  revealRef,
  onNameChange,
  onPhoneChange,
  onOtpChange,
  onConsentChange,
  onSendOtp,
  onVerifyOtp,
  onResetPhoneVerification,
  onNext,
  onRevealMobileForm,
  onHideMobileForm,
}: HeroStage1Props) {
  const canSendOtp = /^[6-9]\d{9}$/.test(values.phone.trim());
  return (
    <section
      className={`fs-stage fs-s1 ${active ? "fs-on" : "fs-off"} ${
        mobileOpen ? "m-open" : ""
      }`}
      aria-labelledby="fs-s1-title"
    >
      <img
        className="fs-bg s1-bg"
        src="/assets/10b5b3e41afd63ef82a26f3c664b5002.jpg"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="fs-shade s1-shade" aria-hidden="true" />
      <div className="fs-wrap">
        <div className="fs-body">
          <div className="fs-copy">
            <div className="m-top fs-rise d1">
              <p className="m-eyebrow">
                <span aria-hidden="true" />
                Premium Holiday Homes · India
              </p>
              <h1 className="m-h1 fs-display">Co-own Luxury Properties.</h1>
              <p className="m-sub fs-display">
                <em>Build wealth through real estate.</em>
              </p>
              <p className="m-desc">
                Own a share of a premium holiday home. Earn rental income,
                benefit from appreciation, and let Fracspace manage everything.
              </p>
            </div>

            <p className="fs-eyebrow fs-rise d1">
              <span aria-hidden="true" />
              Fractional Ownership · Premium Holiday Homes
            </p>
            <h1 className="s1-h1 fs-display fs-rise d2">
              Co-own Luxury Properties.{" "}
              <em>Build Wealth Through Real Estate.</em>
            </h1>
            <p className="fs-desc s1-desc fs-rise d3">
              Invest in premium holiday homes through fractional ownership. Earn
              rental income, benefit from capital appreciation, and let
              Fracspace take care of everything.
            </p>

            <ul className="s1-trust fs-rise d4">
              <li>
                <HomeTrustIcon />
                Premium Managed Properties
              </li>
              <li>
                <PieTrustIcon />
                Fractional Ownership
              </li>
              <li>
                <ShieldTrustIcon />
                Professional Management
              </li>
            </ul>

            <div className="m-bottom fs-rise d3">
              <ul className="m-trust">
                <li>
                  <HomeTrustIcon size={15} />
                  Premium Managed
                </li>
                <li>
                  <PieTrustIcon size={15} />
                  Fractional
                </li>
                <li>
                  <ShieldTrustIcon size={15} />
                  Pro Management
                </li>
              </ul>
              <button
                className="fs-btn s1-reveal"
                type="button"
                ref={revealRef}
                onClick={onRevealMobileForm}
                aria-controls="fs-s1-card"
                aria-expanded={mobileOpen}
              >
                Know More
                <ArrowRightIcon />
              </button>
              <p className="m-foot">
                Fractional ownership · Professionally managed
              </p>
            </div>
          </div>

          <form
            id="fs-s1-card"
            className="fs-card s1-card fs-rise d2"
            noValidate
            onSubmit={onNext}
            aria-describedby="fs-s1-sub"
          >
            <div className="fs-steprow">
              <button
                className="fs-back fs-mback"
                type="button"
                onClick={onHideMobileForm}
              >
                <ArrowLeftIcon />
                Back
              </button>
              <span
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                Step 1 of 2
                <span className="fs-bar" aria-hidden="true">
                  <span style={{ width: "50%" }} />
                </span>
              </span>
            </div>

            <h2 id="fs-s1-title" className="fs-card-h fs-display">
              Your Investment Journey Starts Here.
            </h2>
            <p id="fs-s1-sub" className="fs-card-sub">
              Share your details and discover premium real estate investment
              opportunities with Fracspace.
            </p>

            <div className="fs-fields">
              <div className="fs-field">
                <label className="fs-label" htmlFor="fs-name">
                  Full Name
                </label>
                <input
                  id="fs-name"
                  ref={nameRef}
                  className={`fs-input ${errors.name ? "is-err" : ""}`}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Ananya Rao"
                  value={values.name}
                  onChange={(e) => onNameChange(e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby="fs-name-err"
                  required
                />
                {errors.name && (
                  <p id="fs-name-err" className="fs-err" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="fs-field">
                <div className="fs-label-row">
                  <label className="fs-label" htmlFor="fs-phone">
                    Phone Number
                  </label>
                  {phoneVerified && (
                    <span className="fs-verified-pill">
                      <CheckIcon size={12} />
                      Verified
                    </span>
                  )}
                </div>
                <div className="fs-phone">
                  <span className="fs-cc" aria-hidden="true">
                    +91
                  </span>
                  <input
                    id="fs-phone"
                    ref={phoneRef}
                    className={`fs-input ${errors.phone ? "is-err" : ""}`}
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={values.phone}
                    onChange={(e) => onPhoneChange(e.target.value)}
                    readOnly={phoneVerified}
                    aria-label="Phone number, India +91"
                    aria-invalid={!!errors.phone}
                    aria-describedby="fs-phone-err"
                    required
                  />
                </div>
                {errors.phone && (
                  <p id="fs-phone-err" className="fs-err" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              {otpSent && !phoneVerified && (
                <div className="fs-field fs-otp-box">
                  <div className="fs-label-row">
                    <label className="fs-label" htmlFor="fs-otp">
                      Enter 6-Digit OTP
                    </label>
                    <button
                      type="button"
                      className="fs-otp-resend"
                      onClick={onSendOtp}
                      disabled={otpSending || resendSeconds > 0}
                    >
                      {otpSending
                        ? "Sending…"
                        : resendSeconds > 0
                          ? `Resend in ${resendSeconds}s`
                          : "Resend OTP"}
                    </button>
                  </div>
                  <input
                    id="fs-otp"
                    ref={otpRef}
                    className={`fs-input fs-otp-input ${
                      otpError ? "is-err" : ""
                    }`}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) =>
                      onOtpChange(
                        e.target.value.replace(/\D/g, "").slice(0, 6)
                      )
                    }
                    aria-invalid={!!otpError}
                    aria-describedby="fs-otp-err"
                  />
                  {otpError && (
                    <p id="fs-otp-err" className="fs-err" role="alert">
                      {otpError}
                    </p>
                  )}
                </div>
              )}
              <div className="fs-field">
                <label className="fs-consent" htmlFor="fs-consent">
                  <input
                    id="fs-consent"
                    ref={consentRef}
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => onConsentChange(e.target.checked)}
                    aria-invalid={!!consentError}
                    aria-describedby="fs-consent-err"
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
                  <p id="fs-consent-err" className="fs-err" role="alert">
                    {consentError}
                  </p>
                )}
              </div>
            </div>

            <button
              className="fs-btn"
              type="submit"
              disabled={otpSending || otpVerifying}
              aria-busy={otpSending || otpVerifying}
            >
              {otpSending ? (
                "Sending OTP…"
              ) : otpVerifying ? (
                "Verifying…"
              ) : otpSent && !phoneVerified ? (
                "Verify & Continue"
              ) : (
                <>
                  <span className="lbl-d">Know More</span>
                  <span className="lbl-m">Continue</span>
                </>
              )}
              <ArrowRightIcon />
            </button>

            <p className="fs-privacy">
              <LockIcon style={{ flex: "none", marginTop: "2px" }} />
              Your information is secure and will only be used to assist with
              your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
