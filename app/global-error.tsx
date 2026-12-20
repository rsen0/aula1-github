"use client";

import "./globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#070b10", color: "#e7eef4", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <main style={{ maxWidth: 720, margin: "0 auto", padding: "96px 24px" }}>
          <p style={{ letterSpacing: "0.16em", textTransform: "uppercase", fontSize: 12, color: "#9ec9de" }}>
            OrionTrustLabs
          </p>
          <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.02em", color: "#e7eef4" }}>
            The site hit an unexpected error.
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "#b3c0cb" }}>
            Refresh the page. If it continues, use the contact form once the site is back.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: 24, background: "#e7eef4", color: "#071018", border: 0, padding: "10px 16px" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
