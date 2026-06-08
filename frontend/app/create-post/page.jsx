"use client";

import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import PostForm from "@/components/PostForm";
import { postService } from "@/services/postService";

export default function CreatePostPage() {
  const router = useRouter();

  async function handleCreate(payload) {
    const response = await postService.createPost(payload);
    router.push(`/posts/${response.data.post.id}`);
  }

  return (
    <ProtectedRoute>
      <main className="page-shell max-w-4xl">
        <section className="mb-6">
          <p className="text-sm font-semibold uppercase text-gold">Create</p>
          <h1 className="mt-2 text-3xl font-bold text-ink">New Post</h1>
        </section>
        <PostForm submitLabel="Create Post" onSubmit={handleCreate} />
      </main>
    </ProtectedRoute>
  );
}
