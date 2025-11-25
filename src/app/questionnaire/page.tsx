"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { questions } from "@/lib/questions";
import { Supplement, AnswerMap } from "@/lib/types";

export default function QuestionnairePage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [email, setEmail] = useState("");
  const [pendingRecs, setPendingRecs] = useState<Supplement[] | null>(null);
  const [step, setStep] = useState<"questions" | "email">("questions");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleAssessmentSubmit = async () => {
    const unanswered = questions.filter((q) => !answers[q.id]);
    if (unanswered.length) {
      setError("Please answer every question so we can tailor your stack.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers })
      });
      if (!res.ok) throw new Error("Failed to generate recommendations");
      const data = await res.json();
      setPendingRecs(data.recommendations as Supplement[]);
      setStep("email");
    } catch (err) {
      setError("Could not build your plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async () => {
    if (!pendingRecs) return;
    if (!email.includes("@")) {
      setError("Please enter a valid email to unlock results.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const response = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      if (!response.ok) throw new Error("Email save failed");
      sessionStorage.setItem(
        "suppai-results",
        JSON.stringify({ recommendations: pendingRecs, email })
      );
      router.push("/results");
    } catch (err) {
      setError("We could not save your email. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="px-4 pb-16 pt-10 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold text-brand-700 hover:text-brand-900">
            ← Back to home
          </Link>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">2 minute intake</p>
        </div>

        <div className="mt-8 rounded-3xl border border-brand-100 bg-white p-6 shadow-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Tell us about your goals</h1>
              <p className="text-sm text-slate-600">We only recommend supplements with strong evidence. Answer all questions to unlock your stack.</p>
            </div>
            <div className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
              Step: {step === "questions" ? "1/2" : "2/2"}
            </div>
          </div>

          {error && <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

          {step === "questions" && (
            <div className="mt-8 grid gap-6">
              {questions.map((question, idx) => (
                <div
                  key={question.id}
                  className="fade-in rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Q{idx + 1}</p>
                      <h3 className="text-lg font-semibold text-slate-900">{question.title}</h3>
                      {question.helper && <p className="text-sm text-slate-500">{question.helper}</p>}
                    </div>
                    {answers[question.id] && <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">Selected</span>}
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {question.options.map((option) => {
                      const selected = answers[question.id] === option.value;
                      return (
                        <button
                          key={option.value}
                          onClick={() => handleSelect(question.id, option.value)}
                          className={`text-left rounded-xl border px-3 py-3 text-sm shadow-sm transition focus:outline-none focus:ring-2 focus:ring-brand-200 ${
                            selected
                              ? "border-brand-400 bg-brand-50 text-brand-900 shadow-md"
                              : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:shadow"
                          }`}
                        >
                          <div className="font-semibold">{option.label}</div>
                          {option.description && <p className="text-xs text-slate-500">{option.description}</p>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-600">We use a rule-based AI so only evidence-backed supplements make the list.</p>
                <button
                  onClick={handleAssessmentSubmit}
                  disabled={loading}
                  className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
                >
                  {loading ? "Calculating..." : "Review my recommendations"}
                </button>
              </div>
            </div>
          )}

          {step === "email" && pendingRecs && (
            <div className="fade-in mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5 shadow-inner">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Almost there</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">Unlock your 5-supplement plan</h3>
                <p className="text-sm text-slate-600">Enter your email to save the plan and view results instantly.</p>
                <div className="mt-4 rounded-xl bg-white/80 p-4 text-sm text-slate-700">
                  <p className="font-semibold text-slate-900">What we prepared:</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
                    {pendingRecs.map((rec) => (
                      <li key={rec.id}>{rec.name} — {rec.category}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-slate-500">Full cards with images and affiliate placeholders load on the next page.</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg">
                <p className="text-sm font-semibold text-slate-900">Email required to view results</p>
                <p className="text-sm text-slate-500">We will store it locally so you can get updates and your bonus code.</p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-inner focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
                />
                <button
                  onClick={handleEmailSubmit}
                  disabled={loading}
                  className="mt-4 w-full rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-700 disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Show my results"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
