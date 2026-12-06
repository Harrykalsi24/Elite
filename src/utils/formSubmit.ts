import { BUSINESS } from '../data/business';

export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  propertyType?: 'Residential' | 'Commercial';
  service: string;
  details: string;
}

export interface FormSubmitResult {
  ok: boolean;
  message: string;
}

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${BUSINESS.email}`;

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export async function submitInquiryToFormSubmit(payload: InquiryPayload): Promise<FormSubmitResult> {
  const body: Record<string, string> = {
    _subject: `New Inquiry: ${payload.service || 'General Request'} — ${payload.name.trim()}`,
    _replyto: payload.email.trim(),
    _template: 'table',
    _captcha: 'false',
    Name: payload.name.trim(),
    Email: payload.email.trim(),
    Phone: payload.phone.trim(),
    ...(payload.propertyType ? { 'Property Type': payload.propertyType } : {}),
    Service: payload.service || 'General Inquiry',
    Details: payload.details.trim() || 'Not specified',
  };

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;

    const isSuccess =
      response.ok &&
      (data?.success === true || data?.success === 'true' || data?.success === undefined);

    if (!isSuccess) {
      return {
        ok: false,
        message:
          data?.message ||
          `Submission failed (HTTP ${response.status}). Please try again or call ${BUSINESS.phone}.`,
      };
    }

    return {
      ok: true,
      message: `Your inquiry has been submitted and forwarded to ${BUSINESS.email}.`,
    };
  } catch {
    return {
      ok: false,
      message: `Network error while submitting the form. Please check your connection or call ${BUSINESS.phone}.`,
    };
  }
}
