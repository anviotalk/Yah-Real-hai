import { CheckCircle2, Trash2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { STUDIO_OFFICES } from '../data/studioData';

export interface SavedInquiry {
  reference: string;
  name: string;
  email: string;
  organization: string;
  typology: string;
  scale: string;
  brief: string;
  submittedAt: string;
}

interface InquirySectionProps {
  prefilledSubject: string;
  onClearPrefill: () => void;
}

const STORAGE_KEY = 'ga_studio_inquiries_v1';

const TYPOLOGIES = [
  'Cultural & Civic',
  'Commercial & Mixed-Use',
  'Private Residence',
  'Urban Masterplan',
  'Interior Architecture',
];

const SCALES = ['Under 500 m²', '500 – 2,500 m²', '2,500 – 10,000 m²', 'Over 10,000 m²'];

export function InquirySection({ prefilledSubject, onClearPrefill }: InquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [typology, setTypology] = useState(TYPOLOGIES[0]);
  const [scale, setScale] = useState(SCALES[1]);
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [history, setHistory] = useState<SavedInquiry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry[];
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (prefilledSubject) {
      setBrief((prev) =>
        prev.includes(prefilledSubject)
          ? prev
          : `Commission inquiry inspired by ${prefilledSubject}. `
      );
      setSubmittedRef(null);
    }
  }, [prefilledSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedBrief.length < 12) {
      setError('Please include a short note about your site, location, or project scope.');
      return;
    }

    const refCode = `GA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newEntry: SavedInquiry = {
      reference: refCode,
      name: trimmedName,
      email: trimmedEmail,
      organization: organization.trim() || 'Independent Client',
      typology,
      scale,
      brief: trimmedBrief,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newEntry, ...history].slice(0, 5);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }

    setSubmittedRef(refCode);
    setName('');
    setEmail('');
    setOrganization('');
    setBrief('');
    onClearPrefill();
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore errors
    }
  };

  return (
    <section id="contact" className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Studio Contact Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[13px] font-medium text-[#c81e1e]">Commissions</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl [text-wrap:balance]">
                Start a conversation with our partners.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6e6e73]">
                Share your site location, approximate scale, and schedule. A partner from the
                nearest studio hub responds within two business days.
              </p>

              <div className="mt-8 space-y-4 border-t border-black/[0.06] pt-6 text-sm">
                <div>
                  <span className="text-xs text-[#6e6e73]">Email</span>
                  <p className="mt-0.5 font-medium text-[#1d1d1f]">
                    <a
                      href="mailto:info@globalarchitests.in"
                      className="transition-colors hover:text-[#c81e1e]"
                    >
                      info@globalarchitests.in
                    </a>
                  </p>
                </div>
                <div>
                  <span className="text-xs text-[#6e6e73]">Phone</span>
                  <div className="mt-0.5 flex flex-col gap-0.5 font-mono font-medium text-[#1d1d1f] tabular-nums">
                    <a
                      href="tel:+919911882151"
                      className="w-fit transition-colors hover:text-[#c81e1e]"
                    >
                      +91 99118 82151
                    </a>
                    <a
                      href="tel:+919973982151"
                      className="w-fit transition-colors hover:text-[#c81e1e]"
                    >
                      +91 99739 82151
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 border-t border-black/[0.06] pt-6 sm:grid-cols-2">
                {STUDIO_OFFICES.map((office) => (
                  <div key={office.label}>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-[#c81e1e]">
                      {office.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#1d1d1f]">{office.city}</p>
                    <p className="mt-0.5 text-xs text-[#6e6e73]">{office.address}</p>
                  </div>
                ))}
              </div>
            </div>

            {history.length > 0 && (
              <div className="mt-10 border-t border-black/[0.06] pt-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#1d1d1f]">
                    Saved Inquiries ({history.length})
                  </p>
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="inline-flex items-center gap-1 text-xs text-[#6e6e73] transition-colors hover:text-[#c81e1e]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {history.map((item) => (
                    <li
                      key={item.reference}
                      className="rounded-xl bg-[#f5f5f7] px-4 py-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-medium text-[#c81e1e] tabular-nums">
                          {item.reference}
                        </span>
                        <span className="text-[#6e6e73]">{item.submittedAt}</span>
                      </div>
                      <p className="mt-1 font-medium text-[#1d1d1f]">
                        {item.typology} · {item.scale}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Apple-Style Minimal Consultation Form */}
          <div className="rounded-3xl bg-[#f5f5f7] p-6 sm:p-10 lg:col-span-7">
            {submittedRef ? (
              <div className="flex h-full flex-col justify-center py-8">
                <div className="flex items-center gap-2.5 text-[#1d1d1f]">
                  <CheckCircle2 className="h-6 w-6 text-[#c81e1e]" />
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">
                    Commission Brief Recorded
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">
                  Thank you for contacting Global Architects. Your inquiry has been logged under
                  reference{' '}
                  <span className="font-mono font-semibold text-[#1d1d1f] tabular-nums">
                    {submittedRef}
                  </span>
                  . Our regional studio director will follow up directly with consultation times.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-[#1d1d1f] transition-colors hover:bg-[#e8e8ed]"
                  >
                    Submit Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-[#424245]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Kulkarni"
                      className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#1d1d1f] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-medium text-[#424245]"
                    >
                      Email *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#1d1d1f] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-org"
                      className="block text-xs font-medium text-[#424245]"
                    >
                      Organization / City
                    </label>
                    <input
                      id="inquiry-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Organization or site city"
                      className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#1d1d1f] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-typology"
                      className="block text-xs font-medium text-[#424245]"
                    >
                      Project Typology
                    </label>
                    <select
                      id="inquiry-typology"
                      value={typology}
                      onChange={(e) => setTypology(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#1d1d1f] focus:border-[#1d1d1f] focus:outline-none"
                    >
                      {TYPOLOGIES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#424245]">
                    Estimated Gross Area
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {SCALES.map((option) => {
                      const active = scale === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setScale(option)}
                          className={`min-h-[40px] rounded-xl px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                            active
                              ? 'bg-[#1d1d1f] text-white'
                              : 'bg-white text-[#424245] hover:bg-[#e8e8ed]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="block text-xs font-medium text-[#424245]"
                  >
                    Project Brief *
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Describe site location, architectural goals, and target schedule..."
                    className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#1d1d1f] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#c81e1e]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#6e6e73]">
                    Direct partner review · NDA available upon request.
                  </p>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-xl bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#c81e1e] focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
                  >
                    Request Consultation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
