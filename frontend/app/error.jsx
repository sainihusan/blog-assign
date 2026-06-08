"use client";

import { RotateCcw } from "lucide-react";

export default function Error({ error, reset }) {
  return (
    <main className="page-shell">
      <section className="surface p-6">
        <p className="text-sm font-semibold text-coral">Page error</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Something stopped this page from rendering.</h1>
        <p className="mt-2 text-sm text-stone-600">{error?.message || "Please try again."}</p>
        <button type="button" className="primary-button mt-5" onClick={reset}>
          <RotateCcw size={18} />
          Retry
        </button>
      </section>
    </main>
  );
}
