import { AnswerMap, Supplement } from "./types";

// Library kept in flat JSON so it is easy to swap descriptions or add new research-backed items.
export const SUPPLEMENT_LIBRARY: Supplement[] = [
  {
    id: "b12",
    name: "Vitamin B12 (Methylcobalamin)",
    category: "energy",
    description: "Supports red blood cell formation and mitochondrial energy, especially helpful for low energy or plant-forward diets.",
    researchNote: "Backed by university trials showing improved methylation and energy in deficient adults.",
    amazonLink: "https://amazon.com/placeholder-b12",
    iHerbLink: "https://iherb.com/placeholder-b12"
  },
  {
    id: "coq10",
    name: "CoQ10 (Ubiquinol)",
    category: "energy",
    description: "Improves mitochondrial output and may reduce feelings of fatigue.",
    researchNote: "Multiple double-blind studies in university labs support aerobic performance benefits.",
    amazonLink: "https://amazon.com/placeholder-coq10",
    iHerbLink: "https://iherb.com/placeholder-coq10"
  },
  {
    id: "creatine",
    name: "Creatine Monohydrate",
    category: "muscle_gain",
    description: "Top evidence-based aid for strength, lean mass, and cognitive resilience.",
    researchNote: "Hundreds of peer-reviewed university studies validate performance and brain benefits.",
    amazonLink: "https://amazon.com/placeholder-creatine",
    iHerbLink: "https://iherb.com/placeholder-creatine"
  },
  {
    id: "probiotics",
    name: "Multi-strain Probiotics",
    category: "gut_health",
    description: "Diverse strains to support digestion, regularity, and gut barrier integrity.",
    researchNote: "Clinically studied Lactobacillus and Bifidobacterium blends show improved GI comfort in trials.",
    amazonLink: "https://amazon.com/placeholder-probiotics",
    iHerbLink: "https://iherb.com/placeholder-probiotics"
  },
  {
    id: "ashwagandha",
    name: "Ashwagandha (KSM-66/Withania somnifera)",
    category: "stress",
    description: "Adaptogen that supports cortisol balance, focus, and mood stability.",
    researchNote: "Randomized university studies demonstrate reduced perceived stress and improved HRV.",
    amazonLink: "https://amazon.com/placeholder-ashwagandha",
    iHerbLink: "https://iherb.com/placeholder-ashwagandha"
  },
  {
    id: "magnesium",
    name: "Magnesium Glycinate",
    category: "sleep",
    description: "Highly bioavailable form that calms the nervous system and aids deep sleep.",
    researchNote: "Clinical research links magnesium repletion with improved sleep quality and relaxation.",
    amazonLink: "https://amazon.com/placeholder-magnesium",
    iHerbLink: "https://iherb.com/placeholder-magnesium"
  }
];

const FALLBACK_PRIORITY = ["b12", "coq10", "creatine", "probiotics", "ashwagandha", "magnesium"];

const conditions: { matcher: (answers: AnswerMap) => boolean; ids: string[] }[] = [
  {
    matcher: (answers) =>
      ["energy_low", "energy_medium", "energy_focus"].includes(answers.energy) ||
      answers.focus === "energy_focus",
    ids: ["b12", "coq10"]
  },
  {
    matcher: (answers) => ["muscle_gain", "performance"].includes(answers.muscle),
    ids: ["creatine"]
  },
  {
    matcher: (answers) => ["gut_support"].includes(answers.gut) || answers.autoimmune === "autoimmune_active",
    ids: ["probiotics"]
  },
  {
    matcher: (answers) => answers.stress === "stress_high" || answers.sleep === "sleep_support",
    ids: ["ashwagandha", "magnesium"]
  },
  {
    matcher: (answers) => answers.sleep === "sleep_support" || answers.sleep === "sleep_ok",
    ids: ["magnesium"]
  }
];

export function recommendSupplements(answers: AnswerMap): Supplement[] {
  const picks: Supplement[] = [];
  const addIfFound = (id: string) => {
    const match = SUPPLEMENT_LIBRARY.find((s) => s.id === id);
    if (match && !picks.find((p) => p.id === id)) {
      picks.push(match);
    }
  };

  // Apply simple rule-based logic; swap or add rules here.
  conditions.forEach((rule) => {
    if (rule.matcher(answers)) {
      rule.ids.forEach(addIfFound);
    }
  });

  // Ensure we always show 5 evidence-backed picks.
  FALLBACK_PRIORITY.forEach(addIfFound);

  return picks.slice(0, 5);
}
