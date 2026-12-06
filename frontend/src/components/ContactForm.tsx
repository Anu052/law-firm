import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Lock, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl, firmConfig } from '../config/firmConfig';
import { LEGAL_SERVICES } from '../data/services';
import { STATE_CITIES_MAP } from '../data/regions';

interface ContactFormProps {
  defaultCategory?: string;
  defaultState?: string;
}

interface FormValues {
  fullName: string;
  mobileNumber: string;
  email: string;
  state: string;
  city: string;
  customCity: string;
  serviceCategory: string;
  issueDescription: string;
  preferredContactMethod: 'Phone Call' | 'WhatsApp' | 'Email';
  privacyConsent: boolean;
  website: string; // Honeypot
}

type FieldErrors = Partial<Record<keyof FormValues | 'form', string>>;

const SERVICE_OPTIONS = [
  ...LEGAL_SERVICES.map((s) => s.categoryValue),
  'General Legal Consultation',
];

const INITIAL_VALUES: FormValues = {
  fullName: '',
  mobileNumber: '',
  email: '',
  state: 'Chandigarh',
  city: 'Chandigarh',
  customCity: '',
  serviceCategory: LEGAL_SERVICES[0].categoryValue,
  issueDescription: '',
  preferredContactMethod: 'Phone Call',
  privacyConsent: false,
  website: '',
};

export function ContactForm({ defaultCategory, defaultState }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    state: defaultState && STATE_CITIES_MAP[defaultState] ? defaultState : INITIAL_VALUES.state,
    city:
      defaultState && STATE_CITIES_MAP[defaultState]
        ? STATE_CITIES_MAP[defaultState][0]
        : INITIAL_VALUES.city,
    serviceCategory:
      defaultCategory && SERVICE_OPTIONS.includes(defaultCategory)
        ? defaultCategory
        : INITIAL_VALUES.serviceCategory,
  }));

  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const submitLockRef = useRef(false);

  useEffect(() => {
    if (defaultCategory && SERVICE_OPTIONS.includes(defaultCategory)) {
      setValues((prev) => ({ ...prev, serviceCategory: defaultCategory }));
    }
  }, [defaultCategory]);

  useEffect(() => {
    if (defaultState && STATE_CITIES_MAP[defaultState]) {
      setValues((prev) => ({
        ...prev,
        state: defaultState,
        city: STATE_CITIES_MAP[defaultState][0],
        customCity: '',
      }));
    }
  }, [defaultState]);

  const availableCities = STATE_CITIES_MAP[values.state] || ['Other City'];
  const requiresCustomCity = values.city.startsWith('Other');
  const resolvedCity = requiresCustomCity ? values.customCity.trim() : values.city;

  const validateClient = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digits = values.mobileNumber.replace(/\D/g, '');
    if (!/^[+\d\s()-]{7,20}$/.test(values.mobileNumber.trim()) || digits.length < 10 || digits.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.state.trim()) {
      nextErrors.state = 'Please select your state.';
    }

    if (resolvedCity.length < 2) {
      nextErrors.city = 'Please enter or select your city.';
    }

    if (!values.serviceCategory.trim()) {
      nextErrors.serviceCategory = 'Please select a legal service category.';
    }

    if (values.issueDescription.trim().length < 15) {
      nextErrors.issueDescription =
        'Please describe your legal matter briefly (at least 15 characters).';
    }

    if (!values.privacyConsent) {
      nextErrors.privacyConsent =
        'Please confirm the privacy consent and disclaimer acknowledgement.';
    }

    return nextErrors;
  };

  const handleStateChange = (nextState: string) => {
    const citiesForState = STATE_CITIES_MAP[nextState] || ['Other City'];
    setValues((prev) => ({
      ...prev,
      state: nextState,
      city: citiesForState[0],
      customCity: '',
    }));
    setErrors((prev) => ({ ...prev, state: undefined, city: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitLockRef.current || isSubmitting) {
      return;
    }

    setStatusMessage(null);
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setErrors({});

    try {
      const endpoint = `${firmConfig.apiBaseUrl}/api/contact`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          mobileNumber: values.mobileNumber.trim(),
          email: values.email.trim(),
          state: values.state,
          city: resolvedCity,
          serviceCategory: values.serviceCategory,
          issueDescription: values.issueDescription.trim(),
          preferredContactMethod: values.preferredContactMethod,
          privacyConsent: values.privacyConsent,
          website: values.website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors as FieldErrors);
        }
        setStatusMessage({
          type: 'error',
          text:
            data?.message ||
            'We could not submit your inquiry right now. Please try again or reach out directly via WhatsApp.',
        });
        return;
      }

      setStatusMessage({
        type: 'success',
        text:
          data.message ||
          'Thank you. Your legal inquiry has been delivered to XTREME LAW. Our office will contact you via your preferred method.',
      });
      setValues({
        ...INITIAL_VALUES,
        serviceCategory: values.serviceCategory,
      });
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Network error while connecting to our inquiry service. Please verify your connection or reach us directly via WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  const inputBaseClass =
    'w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-border-subtle bg-white p-6 sm:p-8 lg:p-10 shadow-card"
      aria-label="Legal Consultation Inquiry Form"
    >
      <div className="border-b border-border-subtle pb-5 mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
          Confidential Consultation Request
        </p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-navy">
          Submit Your Legal Inquiry
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Share essential details of your matter below. Inquiries are transmitted directly to our consultation inbox and are not stored in browser storage.
        </p>
      </div>

      {/* Status Alert */}
      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`mb-6 rounded-sm border p-4 text-sm ${
            statusMessage.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          <div className="flex items-start gap-3">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-2">
              <p className="font-medium leading-relaxed">{statusMessage.text}</p>
              {statusMessage.type === 'error' && (
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-900 underline underline-offset-4 hover:text-navy"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Connect via WhatsApp Consultation instead
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Honeypot field hidden from legitimate users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Rajeshwar Singh"
            value={values.fullName}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, fullName: e.target.value }));
              setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            className={`${inputBaseClass} ${errors.fullName ? 'border-red-400' : 'border-border-subtle'}`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="mobileNumber" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="mobileNumber"
            name="mobileNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={values.mobileNumber}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, mobileNumber: e.target.value }));
              setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
            }}
            className={`${inputBaseClass} ${errors.mobileNumber ? 'border-red-400' : 'border-border-subtle'}`}
          />
          {errors.mobileNumber && <p className="mt-1 text-xs text-red-600">{errors.mobileNumber}</p>}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, email: e.target.value }));
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={`${inputBaseClass} ${errors.email ? 'border-red-400' : 'border-border-subtle'}`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        {/* State */}
        <div>
          <label htmlFor="state" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
            State / Union Territory <span className="text-red-600">*</span>
          </label>
          <select
            id="state"
            name="state"
            required
            value={values.state}
            onChange={(e) => handleStateChange(e.target.value)}
            className={`${inputBaseClass} ${errors.state ? 'border-red-400' : 'border-border-subtle'}`}
          >
            <option value="Chandigarh">Chandigarh</option>
            <option value="Punjab">Punjab</option>
            <option value="Haryana">Haryana</option>
            <option value="Other">Other</option>
          </select>
          {errors.state && <p className="mt-1 text-xs text-red-600">{errors.state}</p>}
        </div>

        {/* City */}
        <div>
          <label htmlFor="city" className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
            City / Jurisdiction <span className="text-red-600">*</span>
          </label>
          <select
            id="city"
            name="city"
            required
            value={values.city}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, city: e.target.value }));
              setErrors((prev) => ({ ...prev, city: undefined }));
            }}
            className={`${inputBaseClass} ${errors.city && !requiresCustomCity ? 'border-red-400' : 'border-border-subtle'}`}
          >
            {availableCities.map((cityOption) => (
              <option key={cityOption} value={cityOption}>
                {cityOption}
              </option>
            ))}
          </select>
          {requiresCustomCity && (
            <input
              id="customCity"
              name="customCity"
              type="text"
              placeholder="Enter your city name"
              value={values.customCity}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, customCity: e.target.value }));
                setErrors((prev) => ({ ...prev, city: undefined }));
              }}
              className={`${inputBaseClass} mt-2 ${errors.city ? 'border-red-400' : 'border-border-subtle'}`}
            />
          )}
          {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
        </div>

        {/* Legal Service Category */}
        <div className="sm:col-span-2">
          <label
            htmlFor="serviceCategory"
            className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
          >
            Legal Service Category <span className="text-red-600">*</span>
          </label>
          <select
            id="serviceCategory"
            name="serviceCategory"
            required
            value={values.serviceCategory}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, serviceCategory: e.target.value }));
              setErrors((prev) => ({ ...prev, serviceCategory: undefined }));
            }}
            className={`${inputBaseClass} ${errors.serviceCategory ? 'border-red-400' : 'border-border-subtle'}`}
          >
            {SERVICE_OPTIONS.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.serviceCategory && (
            <p className="mt-1 text-xs text-red-600">{errors.serviceCategory}</p>
          )}
        </div>

        {/* Preferred Contact Method */}
        <div className="sm:col-span-2">
          <span className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
            Preferred Contact Method <span className="text-red-600">*</span>
          </span>
          <div className="grid grid-cols-3 gap-3">
            {(['Phone Call', 'WhatsApp', 'Email'] as const).map((method) => {
              const selected = values.preferredContactMethod === method;
              return (
                <label
                  key={method}
                  className={`flex cursor-pointer items-center justify-center rounded-sm border px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                    selected
                      ? 'border-navy bg-navy text-white'
                      : 'border-border-subtle bg-surface text-navy hover:border-gold'
                  }`}
                >
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value={method}
                    checked={selected}
                    onChange={() =>
                      setValues((prev) => ({ ...prev, preferredContactMethod: method }))
                    }
                    className="sr-only"
                  />
                  {method}
                </label>
              );
            })}
          </div>
        </div>

        {/* Brief Description of Legal Issue */}
        <div className="sm:col-span-2">
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="issueDescription"
              className="block text-xs font-semibold uppercase tracking-wider text-navy"
            >
              Brief Description of Legal Issue <span className="text-red-600">*</span>
            </label>
            <span className="text-[11px] text-slate-400">
              {values.issueDescription.length}/3000
            </span>
          </div>
          <textarea
            id="issueDescription"
            name="issueDescription"
            rows={4}
            maxLength={3000}
            required
            placeholder="Please outline the nature of your legal query, relevant city/court, and any immediate dates or notices (avoid sharing sensitive passwords or confidential attachments here)."
            value={values.issueDescription}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, issueDescription: e.target.value }));
              setErrors((prev) => ({ ...prev, issueDescription: undefined }));
            }}
            className={`${inputBaseClass} resize-y ${errors.issueDescription ? 'border-red-400' : 'border-border-subtle'}`}
          />
          {errors.issueDescription && (
            <p className="mt-1 text-xs text-red-600">{errors.issueDescription}</p>
          )}
        </div>

        {/* Privacy Consent */}
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="privacyConsent"
              checked={values.privacyConsent}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, privacyConsent: e.target.checked }));
                setErrors((prev) => ({ ...prev, privacyConsent: undefined }));
              }}
              className="mt-1 h-4 w-4 rounded-sm border-slate-300 text-navy focus:ring-gold"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              I consent to XTREME LAW reviewing my submitted inquiry to respond to my consultation request. I have read and acknowledge the{' '}
              <Link to="/privacy-policy" className="font-medium text-navy underline hover:text-gold">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link to="/disclaimer" className="font-medium text-navy underline hover:text-gold">
                Legal Disclaimer
              </Link>{' '}
              (including that submitting this form does not create an advocate-client relationship).
            </span>
          </label>
          {errors.privacyConsent && (
            <p className="mt-1.5 text-xs text-red-600">{errors.privacyConsent}</p>
          )}
        </div>
      </div>

      {/* Submit Action */}
      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Lock className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>Direct inquiry relay · No local browser storage</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-navy-light disabled:opacity-65 disabled:cursor-not-allowed border border-gold/40 shadow-sm"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-gold" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Submit Consultation Inquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
