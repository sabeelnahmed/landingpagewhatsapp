const steps = [
  {
    number: "01",
    title: "Fill the Form Below",
    description: "Tell us about your business and your biggest customer engagement challenge.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    number: "02",
    title: "Book a Strategy Call",
    description: "Pick a time that works for you. We'll discuss your goals and show you the platform.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    number: "03",
    title: "Get Your AI Assistant",
    description: "We set up your WhatsApp AI in 24 hours. FREE for the first 30 e-commerce stores.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4" style={{ backgroundColor: '#ECFDF5', color: '#10B981' }}>
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#1F2937' }}>
            Get Started in 3 Simple Steps
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            No technical skills required. We handle everything for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-20 left-[60%] w-full h-0.5"
                  style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6)' }}
                ></div>
              )}

              <div className="bg-white p-8 lg:p-10 rounded-2xl text-center relative z-10" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.06)' }}>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white"
                  style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
                >
                  {step.icon}
                </div>
                <div className="text-sm font-bold mb-3" style={{ color: '#6366F1' }}>{step.number}</div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#1F2937' }}>{step.title}</h3>
                <p style={{ color: '#6B7280' }}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
