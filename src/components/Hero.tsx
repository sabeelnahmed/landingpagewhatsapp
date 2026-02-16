export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center" style={{ background: 'linear-gradient(135deg, #1F2937 0%, #111827 50%, #1F2937 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-center">
          {/* Urgency Banner */}
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 mb-8" style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: '#10B981' }}></span>
              <span className="relative inline-flex rounded-full h-3 w-3" style={{ backgroundColor: '#10B981' }}></span>
            </span>
            <span className="font-semibold text-sm sm:text-base" style={{ color: '#10B981' }}>FREE Setup for First 30 E-commerce Stores</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Turn WhatsApp Into Your
            <span className="block mt-2" style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6, #A855F7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              24/7 Sales Machine
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl max-w-3xl mx-auto mb-12 leading-relaxed" style={{ color: '#9CA3AF' }}>
            AI that handles customer queries, recovers abandoned carts, and broadcasts promos to all your customers — while you sleep.
          </p>

          {/* CTA Button */}
          <button
            onClick={scrollToForm}
            className="group inline-flex items-center gap-3 text-white font-bold text-lg px-10 py-5 rounded-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
            style={{ backgroundColor: '#10B981', boxShadow: '0 20px 40px rgba(16, 185, 129, 0.3)' }}
          >
            Claim Your Free Spot
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>

          {/* Trust Indicators */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm" style={{ color: '#6B7280' }}>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#10B981' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#10B981' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              30-minute strategy call
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#10B981' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Setup in 24 hours
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 rounded-full blur-3xl opacity-20 hidden lg:block" style={{ backgroundColor: '#6366F1' }}></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 rounded-full blur-3xl opacity-20 hidden lg:block" style={{ backgroundColor: '#8B5CF6' }}></div>
    </section>
  );
}
