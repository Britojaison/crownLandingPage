import type { BhkOption } from "@/data/project";

export interface EnquiryPayload {
  bhk: BhkOption;
  name: string;
  mobile: string;
  consent: boolean;
  source: "hero-form" | "site-visit-form" | "floor-plan" | "pricing";
  contextLabel?: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  mobile?: string;
  consent?: string;
}

export interface EnquirySubmissionResult {
  status: "integration_pending" | "submitted" | "error";
  message: string;
}

/**
 * Validates Indian mobile numbers (10 digits starting with 6-9, optionally with +91 or 0 prefix).
 */
export function validateEnquiry(payload: EnquiryPayload): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};
  const trimmedName = payload.name.trim();
  const digits = payload.mobile.replace(/\D/g, "");
  const normalizedMobile =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;

  if (!trimmedName || trimmedName.length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile = "Please enter a valid 10-digit Indian mobile number.";
  }

  if (!payload.consent) {
    errors.consent = "Please accept the communication consent to proceed.";
  }

  return errors;
}

/**
 * Isolated enquiry submission handler.
 * IMPORTANT: No backend/CRM endpoint is connected yet. This function NEVER fakes a successful
 * submission — it transparently returns `integration_pending` so the UI informs the user and
 * provides direct call / WhatsApp options.
 *
 * To connect a real backend later, set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` and replace the return below.
 */
export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<EnquirySubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;

  if (!endpoint) {
    return {
      status: "integration_pending",
      message:
        "Enquiry form integration is not yet connected. Your details were validated locally but were not sent. Please call or message us on WhatsApp directly.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: "Unable to send your enquiry right now. Please try calling or WhatsApp.",
      };
    }

    return {
      status: "submitted",
      message: "Thank you. Our team has received your enquiry and will reach out shortly.",
    };
  } catch {
    return {
      status: "error",
      message: "Network error while sending your enquiry. Please call or message us on WhatsApp.",
    };
  }
}
