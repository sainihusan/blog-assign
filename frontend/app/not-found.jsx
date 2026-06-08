import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="page-shell">
      <section className="surface p-8 text-center">
        <p className="text-sm font-semibold uppercase text-gold">404</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">Page not found</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-stone-600">
          The page you opened is not available in this workspace.
        </p>
        <Link href="/" className="primary-button mt-6">
          <Home size={18} />
          Home
        </Link>
      </section>
    </main>
  );
}
