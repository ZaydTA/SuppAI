import { Question } from "./types";

// Update or reorder these questions to adjust the intake without touching the UI components.
export const questions: Question[] = [
  {
    id: "energy",
    title: "How would you rate your daily energy?",
    helper: "Low energy can point toward B12 or CoQ10 gaps.",
    options: [
      { label: "Always tired", value: "energy_low" },
      { label: "Up and down", value: "energy_medium" },
      { label: "Consistently strong", value: "energy_high" }
    ]
  },
  {
    id: "muscle",
    title: "What best describes your training routine?",
    helper: "Creatine has the strongest data for power output.",
    options: [
      { label: "Lifting 3-5x per week", value: "muscle_gain" },
      { label: "Cardio-focused", value: "endurance" },
      { label: "Light movement", value: "light" }
    ]
  },
  {
    id: "gut",
    title: "How is your gut health right now?",
    helper: "Look for bloating, irregularity, or recent antibiotics.",
    options: [
      { label: "Struggling with bloating", value: "gut_support" },
      { label: "Generally okay", value: "gut_ok" },
      { label: "Rock solid", value: "gut_resilient" }
    ]
  },
  {
    id: "stress",
    title: "How stressed do you feel most weeks?",
    options: [
      { label: "On edge", value: "stress_high" },
      { label: "Manageable", value: "stress_mid" },
      { label: "Calm", value: "stress_low" }
    ]
  },
  {
    id: "sleep",
    title: "How is your sleep quality?",
    options: [
      { label: "Restless or light", value: "sleep_support" },
      { label: "Decent", value: "sleep_ok" },
      { label: "Deep and consistent", value: "sleep_strong" }
    ]
  },
  {
    id: "allergies",
    title: "Do allergies or congestion bother you seasonally?",
    options: [
      { label: "Every season", value: "allergies_high" },
      { label: "Only a little", value: "allergies_mid" },
      { label: "Not really", value: "allergies_low" }
    ]
  },
  {
    id: "autoimmune",
    title: "Any autoimmune flares like eczema or asthma?",
    options: [
      { label: "Yes, flare-ups", value: "autoimmune_active" },
      { label: "Managed", value: "autoimmune_managed" },
      { label: "None", value: "autoimmune_none" }
    ]
  },
  {
    id: "acne",
    title: "How is your skin lately?",
    options: [
      { label: "Frequent breakouts", value: "acne_active" },
      { label: "Occasional", value: "acne_occasional" },
      { label: "Clear", value: "acne_clear" }
    ]
  },
  {
    id: "focus",
    title: "What kind of daytime focus do you want?",
    options: [
      { label: "Stable energy without jitters", value: "energy_focus" },
      { label: "Short bursts for workouts", value: "performance" },
      { label: "Already focused", value: "focus_ok" }
    ]
  },
  {
    id: "health",
    title: "Any specific health concerns we should know?",
    helper: "Pick the closest fit.",
    options: [
      { label: "Blood sugar or metabolic health", value: "metabolic" },
      { label: "Hormone balance", value: "hormone" },
      { label: "None of these", value: "general" }
    ]
  },
  {
    id: "location",
    title: "Where do you live most of the year?",
    helper: "Climate and sun exposure can change micronutrient needs.",
    options: [
      { label: "Mostly indoors / low sun", value: "low_sun" },
      { label: "Temperate with sun", value: "temperate" },
      { label: "Tropical / high sun", value: "high_sun" }
    ]
  },
  {
    id: "diet",
    title: "Pick the diet pattern closest to you.",
    options: [
      { label: "Plant-heavy / vegan", value: "plant" },
      { label: "Balanced omnivore", value: "balanced" },
      { label: "High-protein / low-carb", value: "high_protein" }
    ]
  }
];
