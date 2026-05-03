export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Local-first · Anonymous · No judgment
        </span>
        <h1 className="text-4xl font-bold text-white leading-tight mb-4">
          Stop lying to yourself about{" "}
          <span className="text-[#58a6ff]">how productive you are</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 leading-relaxed">
          Anonymous time tracking built for guilt-ridden developers. Understand your real patterns,
          not the ones you wish you had. Data stays on your device first.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Start tracking — $9/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors"
          >
            Learn more
          </a>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            ["100%", "Local-first"],
            ["0", "Data sold"],
            ["∞", "Guilt-free insights"]
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$9</span>
            <span className="text-[#8b949e]">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to understand your real work patterns.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Local-first time tracking",
              "Pattern analysis dashboard",
              "Anonymous cloud backup",
              "Weekly guilt-free reports",
              "Export your data anytime"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg text-center transition-colors"
          >
            Get started
          </a>
          <p className="text-xs text-[#8b949e] text-center mt-3">Cancel anytime. No questions asked.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Is my data really private?",
              a: "Yes. All tracking happens in your browser first. Cloud sync is optional and anonymized — we never store identifiable information about what you worked on."
            },
            {
              q: "How is this different from other time trackers?",
              a: "We focus on patterns, not performance. No manager dashboards, no productivity scores. Just honest data to help you understand yourself better."
            },
            {
              q: "What happens if I cancel?",
              a: "You keep full access until the end of your billing period and can export all your data. No lock-in, no data held hostage."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Productivity Guilt Tracker · Built for developers who keep it real
      </footer>
    </main>
  );
}
