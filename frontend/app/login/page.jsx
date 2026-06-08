"use client";

import Link from "next/link";
import { LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login, user } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [nextPath, setNextPath] = useState("/dashboard");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setNextPath(params.get("next") || "/dashboard");
  }, []);

  useEffect(() => {
    if (user) {
      router.replace(nextPath);
    }
  }, [nextPath, router, user]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(form);
      router.push(nextPath);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell max-w-xl">
      <section className="surface p-6">
        <h1 className="text-3xl font-bold text-ink">Login</h1>
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
          <div className="space-y-2">
            <label className="label" htmlFor="email">
              Email
            </label>
            <input id="email" name="email" type="email" className="field" value={form.email} onChange={updateField} required />
          </div>
          <div className="space-y-2">
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="field"
              value={form.password}
              onChange={updateField}
              required
            />
          </div>
          <button type="submit" className="primary-button w-full" disabled={loading}>
            <LogIn size={18} />
            {loading ? "Logging in" : "Login"}
          </button>
        </form>
        <p className="mt-5 text-sm text-stone-600">
          New here?{" "}
          <Link href="/register" className="font-semibold text-moss">
            Register
          </Link>
        </p>
      </section>
    </main>
  );
}
