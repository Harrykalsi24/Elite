import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { SERVICES } from '../../data/services';
import { isValidEmail, submitInquiryToFormSubmit } from '../../utils/formSubmit';
import { loadUserPreferences, saveUserPreferences } from '../../utils/session';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactPage() {
  const saved = loadUserPreferences().contactDraft;
  const [name, setName] = useState(saved.name);
  const [email, setEmail] = useState(saved.email);
  const [phone, setPhone] = useState(saved.phone);
  const [service, setService] = useState(saved.service);
  const [details, setDetails] = useState(saved.details);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    saveUserPreferences({
      contactDraft: { name, email, phone, service, details },
    });
  }, [name, email, phone, service, details]);

  const activeServices = SERVICES.filter((s) => s.enabled);

  const runSubmission = async () => {
    setStatus('submitting');
    setStatusMessage('');
    const result = await submitInquiryToFormSubmit({
      name,
      email,
      phone,
      service,
      details,
    });

    if (result.ok) {
      setStatus('success');
      setStatusMessage(result.message);
      saveUserPreferences({
        contactDraft: {
          name: '',
          email: '',
          phone: '',
          service: 'Custom Kitchen Cabinets & Millwork',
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
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    await runSubmission();
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setService('Custom Kitchen Cabinets & Millwork');
    setDetails('');
    setError('');
    setStatus('idle');
    setStatusMessage('');
  };

  return (
    <div className="bg-[#F5F2EC] py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Direct Contact & Hours */}
          <div className="lg:col-span-5 space-y-8 reveal-fade-up">
            <div>
              <span className="text-xs font-medium text-[#B18A4A]">Contact</span>
              <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#171717]">
                Let&apos;s plan your project
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#524B42] leading-relaxed">
                Call directly or submit an inquiry below for electrical contracting, panel upgrades, or custom kitchen cabinetry in Airdrie and Calgary.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6E665A]">Phone</p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-0.5 inline-block text-lg font-semibold text-[#171717] hover:text-[#B18A4A] tabular-nums"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#DCD7CE]">
                <Mail className="w-5 h-5 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6E665A]">Email</p>
                  <a
                    href={BUSINESS.emailHref}
                    className="mt-0.5 inline-block text-sm font-medium text-[#171717] hover:text-[#B18A4A] break-all"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#DCD7CE]">
                <MapPin className="w-5 h-5 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6E665A]">Location</p>
                  <p className="mt-0.5 text-sm font-medium text-[#171717]">{BUSINESS.location.full}</p>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#B18A4A] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#DCD7CE]">
                <Clock className="w-5 h-5 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="w-full">
                  <p className="text-xs text-[#6E665A]">Hours</p>
                  <ul className="mt-1.5 space-y-1.5 text-sm">
                    {BUSINESS.hours.map((row) => (
                      <li key={row.days} className="flex justify-between gap-4">
                        <span className="text-[#524B42]">{row.days}</span>
                        <span className="font-medium text-[#171717] tabular-nums">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inline Estimate Form */}
          <div className="lg:col-span-7 reveal-fade-up reveal-delay-1">
            <div className="p-7 sm:p-9 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE]">
              <h2 className="text-2xl font-semibold text-[#171717]">Request an estimate</h2>
              <p className="mt-1 text-sm text-[#524B42]">
                Submit your project inquiry below and our team will follow up promptly.
              </p>

              {(status === 'idle' || status === 'submitting') && (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {error && (
                    <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#5e554a] mb-2">
                        Your name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] focus:outline-none focus:border-[#B18A4A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-[#5e554a] mb-2">
                        Phone number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] tabular-nums focus:outline-none focus:border-[#B18A4A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#5e554a] mb-2">
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] focus:outline-none focus:border-[#B18A4A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-medium text-[#5e554a] mb-2">
                      Service needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] focus:outline-none focus:border-[#B18A4A]"
                    >
                      {activeServices.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="General Contracting & Electrical Inquiry">
                        General Contracting &amp; Electrical Inquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="block text-xs font-medium text-[#5e554a] mb-2">
                      Project details (optional)
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Kitchen dimensions, door style preferences, panel upgrade, or timeline..."
                      className="w-full px-4 py-3 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] focus:outline-none focus:border-[#B18A4A] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] disabled:opacity-60 cursor-pointer"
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
                      <strong className="text-[#171717]">Service:</strong> {service}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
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

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => void runSubmission()}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] cursor-pointer"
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
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium"
                    >
                      <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                      <span>Call {BUSINESS.phone}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
