import React, { useState } from "react";

// Heurixa – Landing Page (UK SMEs, Pay-on-Results)
// Notes:
// - TailwindCSS required (already set up in this project).
// - No subscriptions: transparent "we only earn when you save" model.
// - Swap hello@heurixa.com and policy links before going live.

export default function App() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [size, setSize] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const leads = JSON.parse(localStorage.getItem("heurixa_waitlist") || "[]");
      leads.push({ email, company, size, ts: new Date().toISOString() });
      localStorage.setItem("heurixa_waitlist", JSON.stringify(leads));
    } catch {}
    setSubmitted(true);
    const body = encodeURIComponent(`Please add me to the waitlist.\n\nEmail: ${email}\nCompany: ${company}\nCompany Size: ${size}`);
    window.location.href = `mailto:hello@heurixa.com?subject=Heurixa%20Waitlist&body=${body}`;
  };

  const Pill = ({ children }) => (
    <span className="px-3 py-1 rounded-full text-xs border border-white/15 bg-white/5">{children}</span>
  );

  const Step = ({ n, title, desc }) => (
    <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
      <div className="text-sm text-white/70">Step {n}</div>
      <div className="mt-1 font-semibold">{title}</div>
      <p className="mt-2 text-sm text-white/80 leading-relaxed">{desc}</p>
    </div>
  );

  const CompareRow = ({ a, b, c }) => (
    <div className="grid grid-cols-3 gap-3 text-sm">
      <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/80">{a}</div>
      <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/80">{b}</div>
      <div className="p-3 rounded-xl bg-white/5 border border-white/10">{c}</div>
    </div>
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0B0F1C] via-[#0B0F1C] to-[#0F172A] text-white">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-[#0B0F1C]/80 to-transparent backdrop-blur border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-white/10 grid place-items-center text-sm font-bold">H</div>
            <span className="font-semibold tracking-wide">Heurixa</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#why" className="hover:text-white">Why us</a>
            <a href="#trust" className="hover:text-white">Trust</a>
            <a href="#waitlist" className="hover:text-white">Get started</a>
          </nav>
          <a href="#waitlist" className="px-4 py-2 rounded-xl bg-white text-[#0B0F1C] text-sm font-semibold">Find my savings</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 pt-16 pb-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Pill>UK SMEs</Pill>
              <Pill>Restaurants • Retail • Cafés</Pill>
              <Pill>Pay only when you save</Pill>
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
              AI that makes your suppliers <span className="underline decoration-indigo-400/60">compete for you</span>.
            </h1>
            <p className="mt-4 text-white/80 md:text-lg">
              Connect QuickBooks or Xero. Heurixa benchmarks every price you pay, flags hidden overcharges, and switches you to better deals automatically. No subscription. No setup fee. You pay only from <span className="text-white font-semibold">verified savings</span>.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#waitlist" className="px-5 py-3 rounded-xl bg-white text-[#0B0F1C] font-semibold">Find my hidden savings</a>
              <a href="#demo" className="px-5 py-3 rounded-xl border border-white/20 font-semibold">See demo</a>
            </div>
            <p className="mt-3 text-xs text-white/60">Typical waste in SMEs is 10–25% across supplies & utilities. Heurixa turns that back into margin.</p>
          </div>
          <div className="p-4 md:p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
            <div className="rounded-2xl border border-white/10 overflow-hidden">
              <div className="p-4 flex items-center justify-between text-xs bg-white/5">
                <span className="text-white/70">/dashboard/savings</span>
                <span className="px-2 py-1 rounded-lg bg-white/10">Preview</span>
              </div>
              <div className="p-6 grid gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center"><div className="text-3xl md:text-4xl font-bold">£12.8k</div><div className="text-xs md:text-sm text-white/70">Annualised savings</div></div>
                  <div className="text-center"><div className="text-3xl md:text-4xl font-bold">18</div><div className="text-xs md:text-sm text-white/70">Anomalies flagged</div></div>
                  <div className="text-center"><div className="text-3xl md:text-4xl font-bold"><span className="align-top">14</span> days</div><div className="text-xs md:text-sm text-white/70">Time to first saving</div></div>
                </div>
                <div className="rounded-xl border border-white/10 p-4">
                  <div className="text-sm font-semibold mb-1">Veg – Tomatoes</div>
                  <p className="text-xs text-white/70">You pay £1.92/kg. UK peers pay £1.61–£1.74/kg (30 days). Potential saving: <span className="text-white">£420/month</span>.</p>
                </div>
                <div className="rounded-xl border border-white/10 p-4">
                  <div className="text-sm font-semibold mb-1">Utilities – Electricity</div>
                  <p className="text-xs text-white/70">Contract renews in 23 days. Similar venues switched at £0.25/kWh. Your rate: £0.31/kWh. Potential saving: <span className="text-white">£310/month</span>.</p>
                </div>
                <div className="rounded-xl border border-white/10 p-4">
                  <div className="text-sm font-semibold mb-1">Packaging</div>
                  <p className="text-xs text-white/70">Alternative supplier offers equivalent SKUs 11% lower. Potential saving: <span className="text-white">£210/month</span>.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-4">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-sm text-white/70">The Problem</div>
            <h3 className="text-lg font-semibold mt-1">SMEs quietly bleed 10–25% on spend</h3>
            <p className="text-sm text-white/80 mt-2">Owners lack time, price transparency, and leverage. Invoices are scattered. Negotiations are ad‑hoc.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="font-semibold">Why it happens</div>
            <ul className="mt-2 text-sm text-white/80 space-y-2">
              <li>• No shared, anonymised benchmark of real prices</li>
              <li>• Manual analysis & switching costs time</li>
              <li>• Vendors rarely reward loyalty with fairness</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="font-semibold">What changes with Heurixa</div>
            <ul className="mt-2 text-sm text-white/80 space-y-2">
              <li>• Always-on monitoring of every supplier price</li>
              <li>• One-click switch or auto‑optimise</li>
              <li>• Savings verified on the next invoice</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">How Heurixa works</h2>
          <p className="mt-2 text-white/80">From invoices to verified savings—fully automated.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <Step n={1} title="Connect accounting" desc="Sign in with QuickBooks or Xero. Read‑only access keeps your books safe." />
            <Step n={2} title="Classify & benchmark" desc="AI categorises spend and compares unit prices with anonymised UK peers." />
            <Step n={3} title="Flag & optimise" desc="We surface overpriced items and either negotiate or switch you—on approval or automatically." />
          </div>
        </div>
      </section>

      {/* Invisible marketplace */}
      <section id="why" className="py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">The invisible marketplace</h2>
          <p className="mt-2 text-white/80">Suppliers compete on merit behind the scenes. You see only the verified best offer.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="font-semibold">Data‑proven fairness</div>
              <p className="mt-2 text-sm text-white/80">Every placement is earned via real invoice outcomes—price, quality, reliability.</p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="font-semibold">Always getting smarter</div>
              <p className="mt-2 text-sm text-white/80">Each invoice strengthens benchmarks, pushing prices toward fair market levels.</p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="font-semibold">Effortless for SMEs</div>
              <p className="mt-2 text-sm text-white/80">No marketplaces to browse. No sales calls. Approve and move—done.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent economics */}
      <section id="economics" className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-semibold">How we earn (simple & fair)</h2>
            <div className="mt-4 grid md:grid-cols-2 gap-6 items-start">
              <div className="text-white/80 text-sm leading-relaxed">
                <p>There’s no subscription, setup fee, or lock‑in. We only earn from <span className="text-white font-semibold">verified savings</span> and from suppliers when we send them business.</p>
                <ul className="mt-4 space-y-2">
                  <li>• <span className="font-semibold text-white">Savings share:</span> 10–20% of what you actually save</li>
                  <li>• <span className="font-semibold text-white">Supplier commission:</span> 5–10% per successful deal</li>
                  <li>• Cancel anytime. Keep all realised savings.</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl border border-white/10 bg-white/5 text-center">
                <div className="text-sm text-white/70">Example</div>
                <div className="mt-2 text-3xl font-semibold">You save £1,000</div>
                <div className="mt-2 text-sm">You keep <span className="font-semibold text-white">£900</span> • We take <span className="font-semibold text-white">£100</span></div>
                <div className="mt-4 text-xs text-white/60">Percentages vary by category and negotiated terms. Always transparent.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive compare */}
      <section id="compare" className="py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">Why it’s different</h2>
          <p className="mt-2 text-white/80">Not another dashboard. A profit partner.</p>
          <div className="mt-6 grid gap-3">
            <CompareRow a="Upfront cost" b="Monthly subscription" c="£0 until savings verified" />
            <CompareRow a="Insights" b="Reports & charts" c="Clear AI actions: ‘Save £600/mo on electricity’" />
            <CompareRow a="Data model" b="Locked per client" c="Anonymised UK network benchmarking" />
            <CompareRow a="Outcome" b="Track spend" c="Grow profit automatically" />
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">Trust & data integrity</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="font-semibold">Read‑only integrations</div>
              <p className="mt-2 text-sm text-white/80">QuickBooks & Xero connections with the least privilege required.</p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="font-semibold">Encryption & anonymisation</div>
              <p className="mt-2 text-sm text-white/80">Data encrypted in transit and at rest. Peer benchmarks are privacy‑preserving.</p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="font-semibold">UK‑based compliance</div>
              <p className="mt-2 text-sm text-white/80">Built for UK SMEs. Clear contracts. Transparent economics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="proof" className="py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-4 text-white/70 text-sm">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">“We didn’t change our workflow—Heurixa made suppliers compete again.”</div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">“First saving in two weeks. Feels like having a procurement team on tap.”</div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">“The alerts are discreet and actionable—approve and move.”</div>
        </div>
      </section>

      {/* Waitlist form */}
      <section id="waitlist" className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-semibold">Join early access (UK SMEs)</h2>
            <p className="mt-2 text-white/80">Risk‑free. No subscription. We only earn when you save.</p>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  required
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 placeholder-white/50 outline-none"
                />
                <input
                  type="text"
                  placeholder="Company (optional)"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 placeholder-white/50 outline-none"
                />
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 outline-none"
                >
                  <option value="">Company size</option>
                  <option value="1-9">1–9</option>
                  <option value="10-49">10–49</option>
                  <option value="50-199">50–199</option>
                  <option value="200+">200+</option>
                </select>
              </div>
              <button type="submit" className="px-5 py-3 rounded-xl bg-white text-[#0B0F1C] font-semibold w-full md:w-auto">Request access</button>
              {submitted && (
                <p className="text-sm text-emerald-300">Thanks! We’ve saved your details locally and opened a draft email as backup.</p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="text-white/70 text-sm">© {new Date().getFullYear()} Heurixa. All rights reserved.</div>
          <div className="flex gap-6 text-sm text-white/70">
            <a href="#demo" className="hover:text-white">Live demo</a>
            <a href="mailto:hello@heurixa.com" className="hover:text-white">Contact</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
