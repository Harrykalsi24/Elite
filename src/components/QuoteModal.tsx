import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Phone, RefreshCw, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';
import { isValidEmail, submitInquiryToFormSubmit } from '../utils/formSubmit';
import { loadUserPreferences, saveUserPreferences } from '../utils/session';

interface QuoteModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function QuoteModal({ isOpen, initialService = '', onClose }: QuoteModalProps) {
  const savedDraft = loadUserPreferences().quoteDraft;
  const [name, setName] = useState(savedDraft.name);
  const [email, setEmail] = useState(savedDraft.email);
  const [phone, setPhone] = useState(savedDraft.phone);
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>(savedDraft.propertyType);
  const [service, setService] = useState(initialService || savedDraft.service);
  const [details, setDetails] = useState(savedDraft.details);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    saveUserPreferences({
      quoteDraft: { name, email, phone, propertyType, service, details },
    });
  }, [name, email, phone, propertyType, service, details]);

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

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    return nextErrors;
  };

  const runSubmission = async () => {
    setStatus('submitting');
    setStatusMessage('');
    const result = await submitInquiryToFormSubmit({
      name,
      email,
      phone,
      propertyType,
      service: service || 'General Electrical & Contracting Inquiry',
      details,
    });

    if (result.ok) {
      setStatus('success');
      setStatusMessage(result.message);
      saveUserPreferences({
        quoteDraft: {
          name: '',
          email: '',
          phone: '',
          propertyType: 'Residential',
          service: '',
          details: '',
        },
      });
    } else {
      setStatus('error');
      setStatusMessage(result.message);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    await runSubmission();
  };

  const handleNewRequest = () => {
    setName('');
    setEmail('');
    setPhone('');
    setPropertyType('Residential');
    setService(initialService);
    setDetails('');
    setErrors({});
    setStatus('idle');
    setStatusMessage('');
  };

  const handleResetAndClose = () => {
    if (status === 'success') {
      handleNewRequest();
    } else {
      setStatus('idle');
      setStatusMessage('');
      setErrors({});
    }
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
              Request a project quote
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

        {(status === 'idle' || status === 'submitting') && (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {(errors.name || errors.email || errors.phone) && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Please review the highlighted fields before submitting.</span>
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
              <label
                htmlFor="quote-email"
                className="block text-xs font-medium text-[#5e554a] mb-2"
              >
                Email address *
              </label>
              <input
                id="quote-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border text-sm text-[#171717] focus:outline-none ${
                  errors.email
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-[#DCD7CE] focus:border-[#B18A4A]'
                }`}
              />
              {errors.email && (
                <p className="mt-2 text-xs text-red-700">{errors.email}</p>
              )}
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
                <option value="">General electrical &amp; contracting inquiry</option>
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
                disabled={status === 'submitting'}
                className="btn-interactive inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit</span>
                )}
              </button>
            </div>
          </form>
        )}

        {status === 'success' && (
          <div className="mt-6 space-y-5" role="status">
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold">Form submitted</h3>
              </div>
              <p className="text-sm text-emerald-900 leading-relaxed">{statusMessage}</p>
            </div>

            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCD7CE] text-xs text-[#524B42] space-y-1.5">
              <p>
                <strong className="text-[#171717]">Name:</strong> {name.trim()}
              </p>
              <p>
                <strong className="text-[#171717]">Email:</strong> {email.trim()}
              </p>
              <p>
                <strong className="text-[#171717]">Phone:</strong> {phone.trim()}
              </p>
              <p>
                <strong className="text-[#171717]">Service:</strong>{' '}
                {service || 'General Electrical & Contracting Inquiry'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="flex-1 px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
              >
                Done
              </button>
              <button
                type="button"
                onClick={handleNewRequest}
                className="px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FFFFFF] text-sm font-medium text-[#171717] hover:border-[#B18A4A] cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="mt-6 space-y-5" role="alert">
            <div className="p-6 rounded-xl bg-red-50 border border-red-200 text-red-950 space-y-3">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold">Submission error</h3>
              </div>
              <p className="text-sm text-red-900 leading-relaxed">{statusMessage}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => void runSubmission()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
                <span>Try again</span>
              </button>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FFFFFF] text-sm font-medium text-[#171717] hover:border-[#B18A4A] cursor-pointer"
              >
                Edit form
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                <span>Call</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
