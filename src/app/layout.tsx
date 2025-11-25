import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SuppAI | Intelligent Supplement Guide",
  description: "Personalized supplement recommendations backed by university-grade evidence."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="text-slate-900 antialiased">
        <div className="min-h-screen bg-gradient-to-b from-brand-50 via-white to-white text-slate-900">
          {children}
        </div>
      </body>
    </html>
  );
}
