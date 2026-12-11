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

const FORMSUBMIT_ENDPOINT =
  (import.meta.env.VITE_FORMSUBMIT_ENDPOINT as string | undefined) ||
  'https://formsubmit.co/4c9a78606a011626c768bdf7ec0d6fda';

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export async function submitInquiryToFormSubmit(payload: InquiryPayload): Promise<FormSubmitResult> {
  const isAjaxEndpoint = FORMSUBMIT_ENDPOINT.includes('/ajax/');

  try {
    if (isAjaxEndpoint) {
      const jsonBody: Record<string, string> = {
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

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(jsonBody),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;

      const isJsonSuccess = data?.success === true || data?.success === 'true';
      if (!response.ok || !isJsonSuccess) {
        return {
          ok: false,
          message:
            data?.message ||
            `Submission failed (HTTP ${response.status}). Please try again or call ${BUSINESS.phone}.`,
        };
      }

      return {
        ok: true,
        message: 'Your inquiry has been submitted successfully. Our team will follow up shortly.',
      };
    }

    const formData = new FormData();
    formData.append('_subject', `New Inquiry: ${payload.service || 'General Request'} — ${payload.name.trim()}`);
    formData.append('_replyto', payload.email.trim());
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    if (typeof window !== 'undefined') {
      formData.append('_next', window.location.href);
    }
    formData.append('Name', payload.name.trim());
    formData.append('Email', payload.email.trim());
    formData.append('Phone', payload.phone.trim());
    if (payload.propertyType) {
      formData.append('Property Type', payload.propertyType);
    }
    formData.append('Service', payload.service || 'General Inquiry');
    formData.append('Details', payload.details.trim() || 'Not specified');

    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      body: formData,
    });

    if (response.type !== 'opaque' && !response.ok) {
      return {
        ok: false,
        message: `Submission failed (HTTP ${response.status}). Please try again or call ${BUSINESS.phone}.`,
      };
    }

    return {
      ok: true,
      message: 'Your inquiry has been submitted successfully. Our team will follow up shortly.',
    };
  } catch {
    return {
      ok: false,
      message: `Network error while submitting the form. Please check your connection or call ${BUSINESS.phone}.`,
    };
  }
}
