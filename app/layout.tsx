import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Churn Analyzer — Subscription Exit Survey Insights",
  description: "Analyze subscription cancellation feedback patterns. Aggregate exit survey responses, identify churn reasons, and get actionable insights to reduce cancellations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="13cb63eb-acc0-43d8-956a-633ce73b9344"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
