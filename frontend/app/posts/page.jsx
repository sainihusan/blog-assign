"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import PostCard from "@/components/PostCard";
import { postService } from "@/services/postService";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState({ search: "", category: "", page: 1 });
  const [draftSearch, setDraftSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      setLoading(true);
      setError("");

      try {
        const response = await postService.getAllPosts({
          search: filters.search,
          category: filters.category,
          page: filters.page,
          limit: 6
        });
        setPosts(response.data.posts);
        setCategories(response.data.categories || []);
        setPagination(response.data.pagination);
      } catch (apiError) {
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, [filters]);

  function handleSearch(event) {
    event.preventDefault();
    setFilters((current) => ({ ...current, search: draftSearch, page: 1 }));
  }

  return (
    <main className="page-shell">
      <section className="mb-6">
        <p className="text-sm font-semibold uppercase text-gold">Posts</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">All Posts</h1>
      </section>

      <form className="mb-6 grid gap-3 rounded-lg border border-stone-200 bg-white p-4 md:grid-cols-[1fr_220px_auto]" onSubmit={handleSearch}>
        <input
          className="field"
          value={draftSearch}
          onChange={(event) => setDraftSearch(event.target.value)}
          placeholder="Search title, content, tag"
        />
        <select
          className="field"
          value={filters.category}
          onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value, page: 1 }))}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <button type="submit" className="primary-button">
          <Search size={18} />
          Search
        </button>
      </form>

      {loading && <Loader label="Loading posts" />}
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
      {!loading && !error && posts.length === 0 && <p className="surface p-5 text-sm text-stone-600">No matching posts.</p>}
      {!loading && posts.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {pagination && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-stone-600">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className="secondary-button"
              disabled={!pagination.hasPreviousPage}
              onClick={() => setFilters((current) => ({ ...current, page: current.page - 1 }))}
            >
              Previous
            </button>
            <button
              type="button"
              className="secondary-button"
              disabled={!pagination.hasNextPage}
              onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
