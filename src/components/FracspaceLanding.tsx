"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import {
  FALLBACK_PROPERTIES,
  fetchFastSellingProperties,
  normalizeIndianPhone,
  sendPhoneOtp,
  submitLead,
  trackLeadEvent,
  validateLeadFields,
  verifyPhoneOtp,
  type FeaturedProperty,
  type LeadField,
  type LeadFormErrors,
  type LeadFormValues,
  type LeadStep,
} from "@/lib/lead";
import { DetailsSections } from "./DetailsSections";
import { FloatingEnquiryWidget } from "./FloatingEnquiryWidget";
import { HeroStage1 } from "./HeroStage1";
import { HeroStage2 } from "./HeroStage2";
import { ChevronDownIcon } from "./Icons";
import { Navbar } from "./Navbar";

const INITIAL_VALUES: LeadFormValues = {
  name: "",
  phone: "",
  email: "",
  city: "",
  budget: "",
  interestedProperty: "",
  timeline: "",
};

export function FracspaceLanding() {
  const [step, setStep] = useState<LeadStep>("1");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [heroOutOfView, setHeroOutOfView] = useState(false);
  const [values, setValues] = useState<LeadFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [enquirySession, setEnquirySession] = useState<{
    id: string;
    token: string;
  } | null>(null);
  const [properties, setProperties] =
    useState<FeaturedProperty[]>(FALLBACK_PROPERTIES);

  const heroRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const budgetRef = useRef<HTMLSelectElement>(null);
  const propertyRef = useRef<HTMLSelectElement>(null);
  const timeRef = useRef<HTMLSelectElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("step");
    if (param === "2" || param === "done") {
      setStep(param);
    }
    fetchFastSellingProperties()
      .then(setProperties)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setHeroOutOfView(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = setTimeout(() => setResendSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendSeconds]);

  const focusLater = useCallback(
    (getEl: () => HTMLElement | null, delay: number) => {
      setTimeout(() => {
        const el = getEl();
        if (el?.focus) {
          try {
            el.focus({ preventScroll: true });
          } catch {
            el.focus();
          }
        }
      }, delay);
    },
    []
  );

  const updateField = useCallback(
    (field: LeadField, value: string) => {
      const nextValues = { ...values, [field]: value };
      setValues(nextValues);

      if (errors[field]) {
        const nextErrors = { ...errors };
        const check = validateLeadFields([field], nextValues);
        if (!check[field]) {
          delete nextErrors[field];
        } else {
          nextErrors[field] = check[field];
        }
        setErrors(nextErrors);
      }
    },
    [errors, values]
  );

  const handleSendOtp = useCallback(() => {
    const phoneErrors = validateLeadFields(["phone"], values);
    if (phoneErrors.phone) {
      setErrors((prev) => ({ ...prev, phone: phoneErrors.phone }));
      focusLater(() => phoneRef.current, 0);
      return;
    }
    if (otpSending) return;
    setOtpSending(true);
    setOtpError("");
    sendPhoneOtp(`+91${values.phone}`)
      .then(() => {
        setOtpSending(false);
        setOtpSent(true);
        setResendSeconds(30);
        focusLater(() => otpRef.current, 80);
      })
      .catch(() => {
        setOtpSending(false);
        setOtpError("Could not send OTP. Please try again.");
      });
  }, [focusLater, otpSending, values]);

  const completePhoneVerification = useCallback(
    (code: string, advanceToStep2: boolean) => {
      if (otpVerifying) return;
      setOtpVerifying(true);
      setOtpError("");
      verifyPhoneOtp(`+91${values.phone}`, code)
        .then((res) => {
          setOtpVerifying(false);
          if (!res.verified) {
            setOtpError(
              res.message || "Invalid OTP. Please check and try again."
            );
            focusLater(() => otpRef.current, 0);
            return;
          }
          setPhoneVerified(true);
          setOtpError("");

          // Capture Step 1 lead (name + verified phone) and store id + token for Step 2 update
          submitLead({
            name: values.name.trim(),
            phone: `+91${values.phone}`,
            source: "investments-landing",
          })
            .then((leadRes) => {
              if (leadRes.data?.id && leadRes.data?.token) {
                setEnquirySession({
                  id: leadRes.data.id,
                  token: leadRes.data.token,
                });
              }
            })
            .catch(() => {
              // Non-blocking: Step 2 will fall back to full submission if Step 1 failed
            });

          if (advanceToStep2) {
            setStep("2");
            setErrors({});
            trackLeadEvent("fracspace_lead_step1", { lead_step: 1 });
            focusLater(() => emailRef.current, 420);
          }
        })
        .catch(() => {
          setOtpVerifying(false);
          setOtpError("Verification failed. Please try again.");
        });
    },
    [focusLater, otpVerifying, values.name, values.phone]
  );

  const handleVerifyOtp = useCallback(
    (advanceOnSuccess = false) => {
      if (otp.length < 4) {
        setOtpError("Enter the OTP sent to your number.");
        focusLater(() => otpRef.current, 0);
        return;
      }
      completePhoneVerification(otp, advanceOnSuccess);
    },
    [completePhoneVerification, focusLater, otp]
  );

  const handleResetPhoneVerification = useCallback(() => {
    setPhoneVerified(false);
    setOtpSent(false);
    setOtp("");
    setOtpError("");
    setResendSeconds(0);
    focusLater(() => phoneRef.current, 50);
  }, [focusLater]);

  const handleNext = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const stepErrors = validateLeadFields(["name", "phone"], values);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        focusLater(
          () => (stepErrors.name ? nameRef.current : phoneRef.current),
          0
        );
        return;
      }
      if (!phoneVerified) {
        if (!otpSent) {
          handleSendOtp();
          return;
        }
        if (otp.length >= 4) {
          handleVerifyOtp(true);
          return;
        }
        setOtpError("Please verify your mobile number with the OTP.");
        focusLater(() => otpRef.current, 0);
        return;
      }
      setStep("2");
      setErrors({});
      trackLeadEvent("fracspace_lead_step1", { lead_step: 1 });
      focusLater(() => emailRef.current, 420);
    },
    [
      focusLater,
      handleSendOtp,
      handleVerifyOtp,
      otp.length,
      otpSent,
      phoneVerified,
      values,
    ]
  );

  const handleBack = useCallback(() => {
    setStep("1");
    setErrors({});
    focusLater(() => nameRef.current, 420);
  }, [focusLater]);

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (submitting) return;

      const allErrors = validateLeadFields(
        [
          "name",
          "phone",
          "email",
          "city",
          "budget",
          "interestedProperty",
          "timeline",
        ],
        values
      );

      if (allErrors.name || allErrors.phone) {
        setStep("1");
        setErrors(allErrors);
        focusLater(() => nameRef.current, 420);
        return;
      }

      if (Object.keys(allErrors).length > 0) {
        setErrors(allErrors);
        if (!consent) {
          setConsentError("Please accept the Privacy Policy to continue.");
        }
        focusLater(
          () =>
            allErrors.email
              ? emailRef.current
              : allErrors.city
                ? cityRef.current
                : allErrors.budget
                  ? budgetRef.current
                  : allErrors.interestedProperty
                    ? propertyRef.current
                    : timeRef.current,
          0
        );
        return;
      }

      if (!consent) {
        setConsentError("Please accept the Privacy Policy to continue.");
        focusLater(() => consentRef.current, 0);
        return;
      }

      const payload = enquirySession
        ? {
            id: enquirySession.id,
            token: enquirySession.token,
            email: values.email.trim(),
            city: values.city.trim(),
            budget: values.budget,
            interestedProperty: values.interestedProperty,
            timeline: values.timeline,
          }
        : {
            name: values.name.trim(),
            phone: `+91${values.phone}`,
            email: values.email.trim(),
            city: values.city.trim(),
            budget: values.budget,
            interestedProperty: values.interestedProperty,
            timeline: values.timeline,
            source: "investments-landing" as const,
          };

      setSubmitting(true);
      setErrors({});

      submitLead(payload)
        .then(() => {
          trackLeadEvent("fracspace_lead_submit", {
            lead_step: 2,
            budget: payload.budget,
            interestedProperty: payload.interestedProperty,
            timeline: payload.timeline,
          });
          setSubmitting(false);
          setStep("done");
          focusLater(() => doneRef.current, 420);
        })
        .catch((err: unknown) => {
          setSubmitting(false);
          const msg =
            err instanceof Error && err.message
              ? err.message
              : "Something went wrong. Please try again in a moment.";
          setErrors({ email: msg });
        });
    },
    [consent, enquirySession, focusLater, submitting, values]
  );

  const handleRevealMobile = useCallback(() => {
    setMobileOpen(true);
    focusLater(() => nameRef.current, 80);
  }, [focusLater]);

  const handleHideMobile = useCallback(() => {
    setMobileOpen(false);
    focusLater(() => revealRef.current, 80);
  }, [focusLater]);

  const handleScrollToTop = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const el = heroRef.current;
      if (el?.scrollIntoView) {
        try {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch {
          el.scrollIntoView();
        }
      }
      if (step === "1") {
        setMobileOpen(true);
        focusLater(() => nameRef.current, 700);
      } else if (step === "2") {
        focusLater(() => emailRef.current, 700);
      }
    },
    [focusLater, step]
  );

  const inStage1 = step === "1";
  const showDetails = !inStage1;

  return (
    <main
      className="fs-root"
      style={{
        position: "relative",
        width: "100%",
        background: "#0A1450",
        color: "#23272A",
      }}
    >
      <Navbar showNavLinks={showDetails} onLogoClick={handleScrollToTop} />

      <div id="fs-top" className="fs-hero" ref={heroRef}>
        <HeroStage1
          active={inStage1}
          mobileOpen={mobileOpen}
          values={values}
          errors={errors}
          otp={otp}
          otpError={otpError}
          otpSent={otpSent}
          otpSending={otpSending}
          otpVerifying={otpVerifying}
          phoneVerified={phoneVerified}
          resendSeconds={resendSeconds}
          nameRef={nameRef}
          phoneRef={phoneRef}
          otpRef={otpRef}
          revealRef={revealRef}
          onNameChange={(val) => updateField("name", val)}
          onPhoneChange={(val) => {
            const normalized = normalizeIndianPhone(val);
            updateField("phone", normalized);
            if (otpSent || phoneVerified) {
              setPhoneVerified(false);
              setOtpSent(false);
              setOtp("");
              setOtpError("");
              setResendSeconds(0);
            }
          }}
          onOtpChange={(val) => {
            setOtp(val);
            if (otpError) setOtpError("");
            if (val.length === 6 && !otpVerifying && !phoneVerified) {
              completePhoneVerification(val, true);
            }
          }}
          onSendOtp={handleSendOtp}
          onVerifyOtp={() => handleVerifyOtp(false)}
          onResetPhoneVerification={handleResetPhoneVerification}
          onNext={handleNext}
          onRevealMobileForm={handleRevealMobile}
          onHideMobileForm={handleHideMobile}
        />

        <HeroStage2
          active={!inStage1}
          step={step}
          submitting={submitting}
          values={values}
          errors={errors}
          properties={properties}
          consent={consent}
          consentError={consentError}
          emailRef={emailRef}
          cityRef={cityRef}
          budgetRef={budgetRef}
          propertyRef={propertyRef}
          timeRef={timeRef}
          consentRef={consentRef}
          doneRef={doneRef}
          onFieldChange={updateField}
          onConsentChange={(checked) => {
            setConsent(checked);
            if (checked && consentError) setConsentError("");
          }}
          onBack={handleBack}
          onSubmit={handleSubmit}
        />

        {showDetails && (
          <a className="pg-cue" href="#fs-why">
            Scroll to explore
            <ChevronDownIcon />
          </a>
        )}
      </div>

      {showDetails && (
        <DetailsSections
          properties={properties}
          onScrollToTop={handleScrollToTop}
          onSelectProperty={(name) =>
            updateField("interestedProperty", name)
          }
        />
      )}

      <FloatingEnquiryWidget
        visible={showDetails && heroOutOfView}
        step={step}
        submitting={submitting}
        values={values}
        errors={errors}
        properties={properties}
        consent={consent}
        consentError={consentError}
        onFieldChange={updateField}
        onConsentChange={(checked) => {
          setConsent(checked);
          if (checked && consentError) setConsentError("");
        }}
        onSubmit={handleSubmit}
      />
    </main>
  );
}
