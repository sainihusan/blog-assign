"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loader from "@/components/Loader";
import PostForm from "@/components/PostForm";
import { postService } from "@/services/postService";

export default function EditPostPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      try {
        const response = await postService.getPost(id);
        setPost(response.data.post);
      } catch (apiError) {
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [id]);

  async function handleUpdate(payload) {
    const response = await postService.updatePost(id, payload);
    router.push(`/posts/${response.data.post.id}`);
  }

  return (
    <ProtectedRoute>
      <main className="page-shell max-w-4xl">
        <section className="mb-6">
          <p className="text-sm font-semibold uppercase text-gold">Edit</p>
          <h1 className="mt-2 text-3xl font-bold text-ink">Edit Post</h1>
        </section>
        {loading && <Loader label="Loading post" />}
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
        {post && <PostForm initialPost={post} submitLabel="Update Post" onSubmit={handleUpdate} />}
      </main>
    </ProtectedRoute>
  );
}
