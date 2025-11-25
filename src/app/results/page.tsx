"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Supplement } from "@/lib/types";
import { placeholderImage } from "@/lib/images";

export default function ResultsPage() {
  const router = useRouter();
  const [recommendations, setRecommendations] = useState<Supplement[]>([]);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("suppai-results");
    if (!stored) {
      router.replace("/questionnaire");
      return;
    }
    try {
      const parsed = JSON.parse(stored) as { recommendations: Supplement[]; email?: string };
      if (!parsed.recommendations) throw new Error("Missing recommendations");
      setRecommendations(parsed.recommendations);
      setEmail(parsed.email ?? null);
    } catch (err) {
      router.replace("/questionnaire");
    }
  }, [router]);

  return (
    <main className="px-4 pb-16 pt-10 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand-700">Your SuppAI Stack</p>
            <h1 className="text-3xl font-bold text-slate-900">5 research-backed supplements</h1>
            <p className="text-sm text-slate-600">Tailored from your answers. Swap images with your favorite generator via the helper in <code>src/lib/images.ts</code>.</p>
          </div>
          <button
            onClick={() => router.push("/questionnaire")}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:shadow"
          >
            Rerun assessment
          </button>
        </div>

        {email && <p className="mt-2 text-sm text-brand-700">Saved for {email}. We\'ll keep your bonus on file.</p>}

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((supplement) => (
            <div
              key={supplement.id}
              className="fade-in card-shadow flex flex-col rounded-3xl border border-white/70 bg-white p-4 transition hover:-translate-y-1"
            >
              <img
                src={placeholderImage(supplement.name)}
                alt={`${supplement.name} placeholder`}
                className="h-40 w-full rounded-2xl object-cover"
              />
              <div className="mt-4 space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {supplement.category}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{supplement.name}</h3>
                <p className="text-sm text-slate-600">{supplement.description}</p>
                <p className="text-xs font-medium text-slate-500">Research: {supplement.researchNote}</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-semibold">
                <a
                  href={supplement.amazonLink || "#"}
                  className="flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-slate-800 transition hover:-translate-y-0.5 hover:bg-slate-50"
                >
                  Amazon ↗
                </a>
                <a
                  href={supplement.iHerbLink || "#"}
                  className="flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-slate-800 transition hover:-translate-y-0.5 hover:bg-slate-50"
                >
                  iHerb ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
