"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loader from "@/components/Loader";
import PostCard from "@/components/PostCard";
import { postService } from "@/services/postService";

export default function MyPostsPage() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      setLoading(true);
      setError("");

      try {
        const response = await postService.getMyPosts({ status, limit: 25 });
        setPosts(response.data.posts);
      } catch (apiError) {
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, [status]);

  async function handleDelete(id) {
    const confirmed = window.confirm("Delete this post?");

    if (!confirmed) {
      return;
    }

    try {
      await postService.deletePost(id);
      setPosts((current) => current.filter((post) => post.id !== id));
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  return (
    <ProtectedRoute>
      <main className="page-shell">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-gold">Mine</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">My Posts</h1>
          </div>
          <select className="field max-w-52" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        {loading && <Loader label="Loading your posts" />}
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
        {!loading && !error && posts.length === 0 && <p className="surface p-5 text-sm text-stone-600">No posts found.</p>}
        {!loading && posts.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} showActions onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </ProtectedRoute>
  );
}
