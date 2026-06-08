"use client";

import Link from "next/link";
import { BookOpen, FilePenLine, FolderOpen, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loader from "@/components/Loader";
import StatCard from "@/components/StatCard";
import { userService } from "@/services/userService";
import { formatDate } from "@/utils/formatDate";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await userService.getDashboard();
        setDashboard(response.data);
      } catch (apiError) {
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <ProtectedRoute>
      <main className="page-shell">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-gold">Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">Your Workspace</h1>
          </div>
          <Link href="/create-post" className="primary-button">
            <PlusCircle size={18} />
            New Post
          </Link>
        </div>

        {loading && <Loader label="Loading dashboard" />}
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
        {dashboard && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Total" value={dashboard.stats.totalPosts} icon={BookOpen} accent="moss" />
              <StatCard label="Published" value={dashboard.stats.publishedPosts} icon={FilePenLine} accent="gold" />
              <StatCard label="Drafts" value={dashboard.stats.draftPosts} icon={FilePenLine} accent="coral" />
              <StatCard label="Categories" value={dashboard.stats.categories} icon={FolderOpen} accent="ink" />
            </div>

            <section className="mt-8">
              <h2 className="text-2xl font-bold text-ink">Recent Posts</h2>
              <div className="mt-4 overflow-hidden rounded-lg border border-stone-200 bg-white">
                {dashboard.recentPosts.length === 0 ? (
                  <p className="p-5 text-sm text-stone-600">No posts yet.</p>
                ) : (
                  dashboard.recentPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/posts/${post.id}`}
                      className="grid gap-2 border-b border-stone-100 p-4 last:border-b-0 hover:bg-stone-50 sm:grid-cols-[1fr_auto]"
                    >
                      <span>
                        <span className="block font-semibold text-ink">{post.title}</span>
                        <span className="text-sm text-stone-500">{post.category}</span>
                      </span>
                      <span className="text-sm text-stone-500">{formatDate(post.updatedAt)}</span>
                    </Link>
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </ProtectedRoute>
  );
}
