export default function LeadMagnet() {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24" style={{ background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 md:p-12 lg:p-16" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                <span className="text-white font-semibold">FREE for First 30 Stores</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Create & Broadcast Promos in Seconds
              </h2>

              <p className="text-lg mb-8 leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                Just text what you want to announce. Our AI creates the poster, you approve it, and it gets broadcasted to all your customers instantly.
              </p>

              <div className="space-y-4 mb-10">
                {['No design skills needed', 'AI generates professional content', 'One-click broadcast to all customers'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#10B981' }}>
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                style={{ backgroundColor: '#10B981', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}
              >
                Get This FREE
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Right Content - Chat Demo */}
            <div className="rounded-2xl p-6 lg:p-8" style={{ backgroundColor: '#111827', boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)' }}>
              <div className="flex items-center gap-3 mb-6 pb-4" style={{ borderBottom: '1px solid #374151' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#10B981' }}>
                  <span className="text-white font-bold text-lg">iA</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">inaara AI</p>
                  <p className="text-sm" style={{ color: '#9CA3AF' }}>WhatsApp Business</p>
                </div>
              </div>

              <div className="space-y-4">
                {/* User Message */}
                <div className="flex justify-end">
                  <div className="px-5 py-3 rounded-2xl rounded-br-md max-w-[85%]" style={{ backgroundColor: '#10B981' }}>
                    <p className="text-white">Announce 15% off on all shoes this weekend</p>
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex justify-start">
                  <div className="px-5 py-4 rounded-2xl rounded-bl-md max-w-[85%]" style={{ backgroundColor: '#1F2937' }}>
                    <p className="text-white mb-3">I've created a promo poster for you:</p>
                    <div className="rounded-xl p-5 text-center mb-3" style={{ background: 'linear-gradient(135deg, #6366F1, #10B981)' }}>
                      <p className="text-3xl font-bold text-white">15% OFF</p>
                      <p className="text-white font-medium">ALL SHOES</p>
                      <p className="text-sm mt-2" style={{ color: 'rgba(255,255,255,0.8)' }}>This Weekend Only!</p>
                    </div>
                    <p className="text-sm" style={{ color: '#9CA3AF' }}>Reply 'YES' to broadcast to 1,247 customers</p>
                  </div>
                </div>

                {/* User Approval */}
                <div className="flex justify-end">
                  <div className="px-5 py-3 rounded-2xl rounded-br-md" style={{ backgroundColor: '#10B981' }}>
                    <p className="text-white font-medium">YES</p>
                  </div>
                </div>

                {/* Confirmation */}
                <div className="flex justify-start">
                  <div className="px-5 py-3 rounded-2xl rounded-bl-md flex items-center gap-2" style={{ backgroundColor: '#1F2937' }}>
                    <svg className="w-5 h-5" style={{ color: '#10B981' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-white">Promo sent to 1,247 customers!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
