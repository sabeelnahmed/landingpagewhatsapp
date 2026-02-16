import { useState } from 'react';
import { submitLead } from '../lib/supabase';
import CalendlyEmbed from './CalendlyEmbed';

const challenges = [
  "Missed customer inquiries",
  "Cart abandonment",
  "Manual follow-ups taking too much time",
  "Creating promotional content",
  "Keeping track of customer data",
  "Other"
];

const countryCodes = [
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+1', country: 'USA/Canada', flag: '🇺🇸' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+234', country: 'Nigeria', flag: '🇳🇬' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪' },
];

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    countryCode: '+91',
    phone: '',
    email: '',
    challenge: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<{ name: string; email: string } | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.phone || !formData.email || !formData.challenge) {
      setError('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    const result = await submitLead({
      name: formData.name,
      phone: `${formData.countryCode} ${formData.phone}`,
      email: formData.email,
      challenge: formData.challenge
    });

    setIsSubmitting(false);

    if (result.success) {
      setSubmittedData({ name: formData.name, email: formData.email });
      setIsSubmitted(true);
    } else {
      setError(result.error || 'Something went wrong. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <section id="lead-form" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#ECFDF5' }}>
              <svg className="w-10 h-10" style={{ color: '#10B981' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#1F2937' }}>You're Almost In!</h2>
            <p className="text-lg" style={{ color: '#6B7280' }}>Book your 30-minute strategy call below to secure your free spot.</p>
          </div>
          <CalendlyEmbed name={submittedData?.name} email={submittedData?.email} />
        </div>
      </section>
    );
  }

  return (
    <section id="lead-form" className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-6" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold">Limited: Only 30 Spots Available</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#1F2937' }}>
            Claim Your Free AI Setup
          </h2>
          <p className="text-lg" style={{ color: '#6B7280' }}>
            Fill in your details and book a call. We'll set up your WhatsApp AI for free.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl" style={{ backgroundColor: '#F9FAFB', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.06)' }}>
          {error && (
            <div className="mb-6 p-4 rounded-xl text-sm" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626' }}>
              {error}
            </div>
          )}

          <div className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border transition-all duration-200 outline-none"
                style={{ borderColor: '#9CA3AF', backgroundColor: '#fff' }}
                onFocus={(e) => e.target.style.borderColor = '#6366F1'}
                onBlur={(e) => e.target.style.borderColor = '#9CA3AF'}
                placeholder="John Doe"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>
                Phone Number
              </label>
              <div className="flex gap-3">
                <select
                  value={formData.countryCode}
                  onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                  className="px-3 py-3.5 rounded-xl border transition-all duration-200 outline-none cursor-pointer"
                  style={{ borderColor: '#9CA3AF', backgroundColor: '#fff', minWidth: '140px' }}
                  onFocus={(e) => e.target.style.borderColor = '#6366F1'}
                  onBlur={(e) => e.target.style.borderColor = '#9CA3AF'}
                >
                  {countryCodes.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.flag} {country.code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                  className="flex-1 px-4 py-3.5 rounded-xl border transition-all duration-200 outline-none"
                  style={{ borderColor: '#9CA3AF', backgroundColor: '#fff' }}
                  onFocus={(e) => e.target.style.borderColor = '#6366F1'}
                  onBlur={(e) => e.target.style.borderColor = '#9CA3AF'}
                  placeholder="9876543210"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border transition-all duration-200 outline-none"
                style={{ borderColor: '#9CA3AF', backgroundColor: '#fff' }}
                onFocus={(e) => e.target.style.borderColor = '#6366F1'}
                onBlur={(e) => e.target.style.borderColor = '#9CA3AF'}
                placeholder="john@example.com"
              />
            </div>

            {/* Challenge */}
            <div>
              <label htmlFor="challenge" className="block text-sm font-semibold mb-2" style={{ color: '#374151' }}>
                What's your biggest challenge?
              </label>
              <select
                id="challenge"
                value={formData.challenge}
                onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border transition-all duration-200 outline-none appearance-none cursor-pointer"
                style={{ borderColor: '#9CA3AF', backgroundColor: '#fff' }}
                onFocus={(e) => e.target.style.borderColor = '#6366F1'}
                onBlur={(e) => e.target.style.borderColor = '#9CA3AF'}
              >
                <option value="">Select a challenge...</option>
                {challenges.map((challenge) => (
                  <option key={challenge} value={challenge}>
                    {challenge}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 mt-4 cursor-pointer"
              style={{ backgroundColor: '#10B981', boxShadow: '0 10px 30px rgba(16, 185, 129, 0.3)' }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Submitting...
                </span>
              ) : (
                "Book My Free Strategy Call"
              )}
            </button>
          </div>

          <p className="mt-5 text-center text-sm" style={{ color: '#9CA3AF' }}>
            Your information is secure and will never be shared.
          </p>
        </form>
      </div>
    </section>
  );
}
