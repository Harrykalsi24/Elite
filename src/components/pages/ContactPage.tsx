import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Copy, Check, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { SERVICES } from '../../data/services';
import { loadUserPreferences, saveUserPreferences } from '../../utils/session';

export function ContactPage() {
  const saved = loadUserPreferences().contactDraft;
  const [name, setName] = useState(saved.name);
  const [phone, setPhone] = useState(saved.phone);
  const [service, setService] = useState(saved.service);
  const [details, setDetails] = useState(saved.details);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    saveUserPreferences({
      contactDraft: { name, phone, service, details },
    });
  }, [name, phone, service, details]);

  const activeServices = SERVICES.filter((s) => s.enabled);

  const summaryText = [
    `Estimate Request — ${BUSINESS.name}`,
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Service: ${service}`,
    `Details: ${details.trim() || 'Not specified'}`,
  ].join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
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
                Call directly or prepare a project summary below for electrical contracting, panel upgrades, or custom kitchen cabinetry in Airdrie and Calgary.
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
                Select electrical or custom cabinetry below to generate a clean project summary.
              </p>

              {!submitted ? (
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
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 min-h-11 rounded-lg bg-[#FFFFFF] border border-[#DCD7CE] text-sm text-[#171717] tabular-nums focus:outline-none focus:border-[#B18A4A]"
                      />
                    </div>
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
                    className="btn-interactive w-full sm:w-auto px-6 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
                  >
                    Prepare project summary
                  </button>
                </form>
              ) : (
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" strokeWidth={1.5} />
                    <span>Summary ready. Call {BUSINESS.phone} or copy your project details below.</span>
                  </div>
                  <pre className="p-4 rounded-lg bg-[#F5F2EC] border border-[#DCD7CE] text-xs text-[#171717] whitespace-pre-wrap font-sans leading-relaxed">
                    {summaryText}
                  </pre>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium"
                    >
                      <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                      <span>Call {BUSINESS.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FFFFFF] text-sm font-medium text-[#171717] cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#B18A4A]" /> : <Copy className="w-4 h-4 text-[#737373]" />}
                      <span>{copied ? 'Copied' : 'Copy summary'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-3 min-h-11 text-sm font-medium text-[#524B42] hover:text-[#171717] cursor-pointer"
                    >
                      Edit
                    </button>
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
