import { useEffect } from 'react';

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: Element }) => void;
    };
  }
}

interface CalendlyEmbedProps {
  baseUrl?: string;
  name?: string;
  email?: string;
}

export default function CalendlyEmbed({
  baseUrl = 'https://calendly.com/sabeelnahmed/realty-aci',
  name,
  email
}: CalendlyEmbedProps) {

  // Build URL with prefilled data
  const buildCalendlyUrl = () => {
    const params = new URLSearchParams();
    if (name) params.set('name', name);
    if (email) params.set('email', email);

    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  };

  const fullUrl = buildCalendlyUrl();

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)' }}>
      <div
        className="calendly-inline-widget"
        data-url={fullUrl}
        style={{ minWidth: '320px', height: '700px' }}
      />
      <p className="text-center text-sm py-4" style={{ color: '#9CA3AF', borderTop: '1px solid #F3F4F6' }}>
        Can't see the calendar?{' '}
        <a href={fullUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: '#6366F1' }}>
          Click here to book directly
        </a>
      </p>
    </div>
  );
}
