"use client";

import { useState, useId, type FormEvent } from "react";
import { Phone, MessageCircle, AlertCircle, CheckCircle2 } from "lucide-react";
import { PROJECT_DATA, getWhatsAppUrl, type BhkOption } from "@/data/project";
import {
  submitEnquiry,
  validateEnquiry,
  type EnquirySubmissionResult,
  type EnquiryValidationErrors,
} from "@/lib/enquiry";

interface EnquiryFormProps {
  variant: "horizontal" | "vertical";
  source: "hero-form" | "site-visit-form";
  title?: string;
  submitLabel?: string;
  selectedBhk?: BhkOption;
  onBhkChange?: (bhk: BhkOption) => void;
  contextLabel?: string;
}

export default function EnquiryForm({
  variant,
  source,
  title,
  submitLabel = "Book my site visit",
  selectedBhk,
  onBhkChange,
  contextLabel,
}: EnquiryFormProps) {
  const idPrefix = useId();
  const [internalBhk, setInternalBhk] = useState<BhkOption>("2 BHK");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);

  const bhk = selectedBhk ?? internalBhk;
  const setBhk = (next: BhkOption) => {
    setInternalBhk(next);
    onBhkChange?.(next);
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    const validationErrors = validateEnquiry({
      bhk,
      name,
      mobile,
      consent,
      source,
      contextLabel,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const response = await submitEnquiry({
      bhk,
      name: name.trim(),
      mobile: mobile.trim(),
      consent,
      source,
      contextLabel,
    });
    setSubmitting(false);
    setResult(response);
  }

  const isHorizontal = variant === "horizontal";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        isHorizontal
          ? "w-full rounded-[20px] bg-pure-white px-5 py-[18px] sm:px-6 sm:py-[18px] shadow-[0_16px_44px_rgba(41,26,18,0.09),0_4px_14px_rgba(41,26,18,0.04)] border border-beige/50"
          : "w-full rounded-2xl bg-pure-white px-6 py-7 sm:px-8 sm:py-8 shadow-[0_18px_50px_rgba(41,26,18,0.10)] border border-beige/60"
      }
      aria-label={title ?? "Site visit enquiry form"}
    >
      {title && (
        <h3 className="font-serif-display text-2xl sm:text-[28px] italic font-medium text-espresso mb-5 leading-tight">
          {title}
        </h3>
      )}

      <div
        className={
          isHorizontal
            ? "grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1fr_minmax(220px,0.9fr)] lg:items-end lg:gap-5"
            : "flex flex-col gap-4"
        }
      >
        {/* BHK selector */}
        <div>
          <span
            className={`block font-medium text-espresso/90 mb-2 ${
              isHorizontal ? "text-[15px]" : "text-xs"
            }`}
          >
            Which home do you want?
          </span>
          <div
            className="grid grid-cols-2 gap-2.5"
            role="radiogroup"
            aria-label="Home configuration"
          >
            {(["2 BHK", "3 BHK"] as const).map((option) => {
              const active = bhk === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setBhk(option)}
                  className={`${
                    isHorizontal ? "h-[52px] text-[15px]" : "h-11 text-sm"
                  } rounded-lg border font-medium transition-colors duration-200 ${
                    active
                      ? "bg-espresso border-espresso text-pure-white"
                      : "bg-pure-white border-beige text-espresso hover:border-champagne-gold"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className={`block font-medium text-espresso/90 mb-2 ${
              isHorizontal ? "text-[15px]" : "text-xs"
            }`}
          >
            Your name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder={isHorizontal ? "" : "Enter your name"}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            className={`${
              isHorizontal ? "h-[52px] text-[15px]" : "h-11 text-sm"
            } w-full rounded-lg border px-4 text-espresso placeholder:text-espresso/40 bg-pure-white transition-colors ${
              errors.name
                ? "border-red-600 focus:border-red-600"
                : "border-beige focus:border-champagne-gold"
            }`}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} className="mt-1 text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        {/* Mobile */}
        <div>
          <label
            htmlFor={`${idPrefix}-mobile`}
            className={`block font-medium text-espresso/90 mb-2 ${
              isHorizontal ? "text-[15px]" : "text-xs"
            }`}
          >
            Mobile number
          </label>
          <input
            id={`${idPrefix}-mobile`}
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
            }}
            placeholder={isHorizontal ? "" : "10-digit mobile number"}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? `${idPrefix}-mobile-error` : undefined}
            className={`${
              isHorizontal ? "h-[52px] text-[15px]" : "h-11 text-sm"
            } w-full rounded-lg border px-4 text-espresso placeholder:text-espresso/40 bg-pure-white transition-colors ${
              errors.mobile
                ? "border-red-600 focus:border-red-600"
                : "border-beige focus:border-champagne-gold"
            }`}
          />
          {errors.mobile && (
            <p id={`${idPrefix}-mobile-error`} className="mt-1 text-xs text-red-700">
              {errors.mobile}
            </p>
          )}
        </div>

        {/* Consent on vertical layout sits above submit */}
        {!isHorizontal && (
          <div>
            <label
              htmlFor={`${idPrefix}-consent`}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-espresso/75 cursor-pointer"
            >
              <input
                id={`${idPrefix}-consent`}
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                }}
                aria-invalid={Boolean(errors.consent)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-beige accent-espresso"
              />
              <span>
                Cinco India may call, SMS or WhatsApp me about this enquiry, even if
                I&apos;m on DND.{" "}
                <a
                  href={PROJECT_DATA.contact.privacyUrl}
                  className="underline underline-offset-2 hover:text-espresso"
                >
                  Privacy policy
                </a>
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1 text-xs text-red-700">{errors.consent}</p>
            )}
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={submitting}
          className={`rounded-full bg-royal-gold hover:bg-champagne-gold text-espresso hover:text-pure-white font-medium transition-colors duration-300 disabled:opacity-60 whitespace-nowrap ${
            isHorizontal
              ? "h-[52px] w-full px-8 text-[15px] sm:text-base"
              : "h-11 w-full mt-1 text-sm"
          }`}
        >
          {submitting ? "Checking..." : submitLabel}
        </button>
      </div>

      {/* Consent row on horizontal layout */}
      {isHorizontal && (
        <div className="mt-3">
          <label
            htmlFor={`${idPrefix}-consent`}
            className="inline-flex items-start sm:items-center gap-2.5 text-xs text-espresso/75 cursor-pointer"
          >
            <input
              id={`${idPrefix}-consent`}
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
              }}
              aria-invalid={Boolean(errors.consent)}
              className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 rounded border-beige accent-espresso"
            />
            <span>
              Cinco India may call, SMS or WhatsApp me about this enquiry, even if
              I&apos;m on DND.{" "}
              <a
                href={PROJECT_DATA.contact.privacyUrl}
                className="underline underline-offset-2 hover:text-espresso"
              >
                Privacy policy
              </a>
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1 text-xs text-red-700">{errors.consent}</p>
          )}
        </div>
      )}

      {/* Honest status message — never fakes CRM submission */}
      {result && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
            result.status === "submitted"
              ? "border-emerald-300 bg-emerald-50 text-emerald-950"
              : "border-champagne-gold/50 bg-ivory text-espresso"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {result.status === "submitted" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-champagne-gold mt-0.5" />
            )}
            <div className="space-y-2">
              <p className="font-medium">
                {result.status === "integration_pending"
                  ? "Form ready — CRM connection pending"
                  : result.status === "submitted"
                    ? "Enquiry received"
                    : "Could not send enquiry"}
              </p>
              <p className="text-espresso/80">{result.message}</p>
              {result.status !== "submitted" && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={PROJECT_DATA.contact.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-3.5 py-1.5 text-xs font-medium text-ivory hover:bg-champagne-gold transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call {PROJECT_DATA.contact.phoneDisplay}
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Cinco India, I am ${name.trim() || "interested"} and I would like to book a site visit for a ${bhk} home at Cinco Crown, Kalapatti.${contextLabel ? ` (${contextLabel})` : ""}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-espresso/25 bg-pure-white px-3.5 py-1.5 text-xs font-medium text-espresso hover:border-espresso transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Message on WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
