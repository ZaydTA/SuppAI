"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) =>
    {
      e.preventDefault();
      setMessage(null);
      setLoading(true);
      try {
        const response = await fetch("/api/email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        });
        if (!response.ok) throw new Error("Unable to save email");
        setMessage("Saved. Your bonus code unlocks after the assessment.");
        setEmail("");
      } catch (err) {
        setMessage("We could not save that email. Please try again.");
      } finally {
        setLoading(false);
      }
    };

  return (
    <main className="px-4 pb-16 pt-10 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <nav className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/80 px-5 py-3 shadow-sm backdrop-blur">
          <div className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <span className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600" />
            SuppAI
          </div>
          <Link
            href="/questionnaire"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Start assessment
          </Link>
        </nav>

        <section className="mt-14 grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <p className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700 shadow-sm">
              Evidence-first supplement intelligence
            </p>
            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
              AI-crafted supplement plans grounded in university research.
            </h1>
            <p className="text-lg text-slate-600">
              SuppAI blends a quick intake with a rule-based engine to spotlight the five most supported supplements for your goals—no fluff, just science-backed picks.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/questionnaire"
                className="rounded-full bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-brand-700"
              >
                Start the 2-minute assessment
              </Link>
              <div className="text-sm text-slate-500">
                Backed by clinical literature • Mobile-friendly • Instant results
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-brand-100 bg-white/80 p-5 shadow-lg backdrop-blur-sm">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Bonus: 10% off when you finish the quiz</p>
                  <p className="text-sm text-slate-500">Drop your email to lock in the discount and preview our launch list.</p>
                </div>
                <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
                  >
                    {loading ? "Saving..." : "Save my spot"}
                  </button>
                </form>
              </div>
              {message && <p className="mt-3 text-sm text-brand-700">{message}</p>}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-3xl bg-gradient-to-br from-brand-200 to-brand-50" />
            <div className="gradient-border card-shadow rounded-3xl border border-white/60 bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">What to expect</h3>
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">2 mins</span>
              </div>
              <ul className="mt-4 space-y-3 text-slate-600">
                <li className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />10–15 quick questions on energy, recovery, gut, stress, sleep, and skin.</li>
                <li className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />Rule-based AI surfaces only supplements with robust university evidence.</li>
                <li className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />Get 5 picks with explainer blurbs, placeholder images, and affiliate-ready buttons.</li>
              </ul>
              <div className="mt-6 rounded-2xl bg-slate-900 px-4 py-5 text-white">
                <p className="text-sm uppercase tracking-[0.2em] text-brand-100">Smooth Flow</p>
                <p className="mt-2 text-xl font-semibold">Email captured before results. Instant redirect to your personalized stack.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
