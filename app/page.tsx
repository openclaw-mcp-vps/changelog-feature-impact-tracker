export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Product Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-track which changelog updates{" "}
          <span className="text-[#58a6ff]">actually move the needle</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Ingest your changelog via API or webhook, correlate every release with customer usage metrics, and instantly see which product updates drive real engagement — no guesswork.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start tracking for $49/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to start a trial. Cancel anytime.</p>

        {/* Feature highlights */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6 text-left">
          {[
            { title: "Webhook Ingestion", desc: "Push changelog entries from GitHub, Linear, or any tool via a simple webhook." },
            { title: "Metric Correlation", desc: "Time-series analysis maps each release to DAU, retention, and feature adoption shifts." },
            { title: "Impact Score", desc: "Every changelog entry gets a ranked impact score so you know what to ship next." },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$49</p>
          <p className="text-[#8b949e] mb-6">/month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Unlimited changelog entries",
              "Connect up to 5 analytics sources",
              "Automated impact scoring",
              "Slack & email digest reports",
              "API + webhook access",
              "Priority support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-5">
          {[
            {
              q: "Which analytics platforms do you support?",
              a: "We support Mixpanel, Amplitude, PostHog, and any platform that exposes a REST API or CSV export. Custom integrations are available on request.",
            },
            {
              q: "How does the impact correlation work?",
              a: "We use a time-series diff model that compares a 7-day baseline before each release against the 7 days after, controlling for seasonality and concurrent releases.",
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel from your billing dashboard at any time. You keep access until the end of your billing period with no hidden fees.",
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Changelog Impact Tracker. All rights reserved.
      </footer>
    </main>
  )
}
