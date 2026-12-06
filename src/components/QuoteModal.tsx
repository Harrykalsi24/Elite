import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';
import { loadUserPreferences, saveUserPreferences } from '../utils/session';

interface QuoteModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

export function QuoteModal({ isOpen, initialService = '', onClose }: QuoteModalProps) {
  const savedDraft = loadUserPreferences().quoteDraft;
  const [name, setName] = useState(savedDraft.name);
  const [phone, setPhone] = useState(savedDraft.phone);
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>(savedDraft.propertyType);
  const [service, setService] = useState(initialService || savedDraft.service);
  const [details, setDetails] = useState(savedDraft.details);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');

  useEffect(() => {
    saveUserPreferences({
      quoteDraft: { name, phone, propertyType, service, details },
    });
  }, [name, phone, propertyType, service, details]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeServices = SERVICES.filter((s) => s.enabled);

  const summaryText = [
    `Quote Request — ${BUSINESS.name}`,
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Property Type: ${propertyType}`,
    `Service: ${service || 'General Electrical Inquiry'}`,
    `Details: ${details.trim() || 'Not specified'}`,
  ].join('\n');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopy = async () => {
    setCopyError('');
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopyError('Unable to copy automatically. Please select and copy the summary above.');
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setCopied(false);
    setCopyError('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101010]/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="no-scrollbar modal-panel-enter w-full max-w-xl bg-[#FAF8F4] border border-[#DCD7CE] rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#DCD7CE]">
          <div>
            <span className="text-xs font-medium text-[#B18A4A]">
              Estimate request
            </span>
            <h2
              id="quote-modal-title"
              className="mt-2 text-2xl font-semibold text-[#171717]"
            >
              Request an electrical quote
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close quote modal"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#737373] hover:text-[#171717] hover:bg-[#DCD7CE]/40 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {(errors.name || errors.phone) && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Please review the highlighted fields before continuing.</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-medium text-[#5e554a] mb-2"
                >
                  Your name *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border text-sm text-[#171717] focus:outline-none ${
                    errors.name
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-[#DCD7CE] focus:border-[#B18A4A]'
                  }`}
                />
                {errors.name && (
                  <p className="mt-2 text-xs text-red-700">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-phone"
                  className="block text-xs font-medium text-[#5e554a] mb-2"
                >
                  Phone number *
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  className={`w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border text-sm text-[#171717] tabular-nums focus:outline-none ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-[#DCD7CE] focus:border-[#B18A4A]'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-2 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#5e554a] mb-2">
                Property type
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(['Residential', 'Commercial'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setPropertyType(type)}
                    className={`py-3 px-4 min-h-11 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                      propertyType === type
                        ? 'bg-[#171717] text-[#F5F2EC] border-[#171717]'
                        : 'bg-[#FFFFFF] text-[#171717] border-[#DCD7CE] hover:border-[#171717]/40'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="quote-service"
                className="block text-xs font-medium text-[#5e554a] mb-2"
              >
                Service needed
              </label>
              <select
                id="quote-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] focus:outline-none focus:border-[#B18A4A]"
              >
                <option value="">General electrical inquiry</option>
                {activeServices.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="quote-details"
                className="block text-xs font-medium text-[#5e554a] mb-2"
              >
                Project details (optional)
              </label>
              <textarea
                id="quote-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] focus:outline-none focus:border-[#B18A4A] resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] hover:text-[#B18A4A] transition-colors min-h-11"
              >
                <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                <span className="tabular-nums">Or call {BUSINESS.phone}</span>
              </a>

              <button
                type="submit"
                className="btn-interactive px-6 py-3 min-h-11 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] cursor-pointer"
              >
                Prepare quote summary
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-5">
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" strokeWidth={1.5} />
              <span>
                Quote summary prepared. Call <span className="tabular-nums">{BUSINESS.phone}</span> directly or copy your summary below.
              </span>
            </div>

            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCD7CE]">
              <p className="text-sm font-semibold text-[#171717]">
                Project summary
              </p>
              <pre className="mt-3 p-4 rounded-lg bg-[#F5F2EC] border border-[#DCD7CE] text-xs text-[#171717] whitespace-pre-wrap font-sans leading-relaxed tabular-nums">
                {summaryText}
              </pre>
            </div>

            {copied && (
              <p role="status" className="text-xs font-medium text-emerald-800">
                Summary copied to clipboard.
              </p>
            )}
            {copyError && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {copyError}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                <span className="tabular-nums">Call {BUSINESS.phone}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FFFFFF] text-sm font-medium text-[#171717] hover:border-[#B18A4A] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#737373]" strokeWidth={1.5} />
                    <span>Copy summary</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center justify-center px-4 py-3 min-h-11 rounded-lg text-sm font-medium text-[#5e554a] hover:text-[#171717] transition-colors cursor-pointer"
              >
                Edit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
