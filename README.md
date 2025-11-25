# SuppAI

A minimalist, mobile-friendly Next.js + Tailwind MVP that collects a quick health intake, captures email, and returns five evidence-backed supplement recommendations.

## Features
- Landing page inspired by cld-nine aesthetics with CTA and email capture.
- 10–15 question intake covering energy, muscle gain, gut health, stress, sleep, skin, allergies, autoimmune, and environment.
- Serverless API route with rule-based recommendation engine and easily editable JSON supplement library.
- Results page with five rounded cards, placeholder images, and affiliate link placeholders.
- Email capture stored locally in `data/emails.json` before results unlock.

## Running the app
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000 to view the experience.

### Editing content
- Questions: `src/lib/questions.ts`
- Supplement logic/library: `src/lib/recommendations.ts`
- Placeholder images: `src/lib/images.ts`
- Styling tokens: `tailwind.config.ts` and `src/app/globals.css`
