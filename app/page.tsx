export default function Home() {
  const faqs = [
    {
      q: "How does the AI categorize churn reasons?",
      a: "Our AI reads each exit survey response and groups them into themes like pricing, missing features, poor onboarding, or competitor switch — giving you a clear breakdown instantly."
    },
    {
      q: "Can I import existing survey data?",
      a: "Yes. Upload a CSV of past responses or connect via API. The analyzer processes historical data so you get insights from day one."
    },
    {
      q: "What billing platform do you use?",
      a: "We use Lemon Squeezy for secure, hassle-free subscription billing. Cancel anytime from your customer portal."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          SaaS Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Guessing Why Customers Cancel
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Aggregate exit survey responses, let AI surface churn patterns, and get clear actions to reduce cancellations — all in one dashboard.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Analyzing — $18/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No setup fees. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["AI Churn Categorization", "CSV & API Ingestion", "Interactive Dashboard", "Trend Alerts", "Actionable Insights"].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center shadow-xl">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Single Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$18</p>
          <p className="text-sm text-[#6e7681] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited survey responses",
              "AI-powered churn categorization",
              "CSV upload + REST API",
              "Interactive analytics dashboard",
              "Weekly insight digest emails",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Churn Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
