"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, PlusCircle } from "lucide-react";
import Loader from "@/components/Loader";
import PostCard from "@/components/PostCard";
import { postService } from "@/services/postService";
import { useAuth } from "@/context/AuthContext";

export default function HomeFeed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await postService.getAllPosts({ limit: 3 });
        setPosts(response.data.posts);
      } catch (apiError) {
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  return (
    <section className="page-shell">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-gold">Latest</p>
          <h2 className="text-2xl font-bold text-ink">Recent Posts</h2>
        </div>
        <Link href="/posts" className="secondary-button">
          <ArrowRight size={18} />
          Browse All
        </Link>
      </div>

      {loading && <Loader label="Loading posts" />}
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
      {!loading && !error && posts.length === 0 && (
        <div className="surface p-6">
          <h3 className="text-xl font-bold text-ink">No posts yet</h3>
          <p className="mt-2 text-sm text-stone-600">Create the first note and it will appear here.</p>
          {user && (
            <Link href="/create-post" className="primary-button mt-5">
              <PlusCircle size={18} />
              New Post
            </Link>
          )}
        </div>
      )}
      {!loading && posts.length > 0 && (
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
