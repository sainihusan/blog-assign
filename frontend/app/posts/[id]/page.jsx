"use client";

import Link from "next/link";
import { Edit, Trash2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import { useAuth } from "@/context/AuthContext";
import { postService } from "@/services/postService";
import { formatDate } from "@/utils/formatDate";

export default function SinglePostPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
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

  async function handleDelete() {
    const confirmed = window.confirm("Delete this post?");

    if (!confirmed) {
      return;
    }

    try {
      await postService.deletePost(post.id);
      router.push("/my-posts");
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  const canEdit = user && post && (user.role === "admin" || user.id === post.authorId);

  return (
    <main className="page-shell max-w-4xl">
      {loading && <Loader label="Loading post" />}
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
      {post && (
        <article className="surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-sm text-stone-500">
              <span>{post.category}</span>
              <span>{formatDate(post.updatedAt)}</span>
              <span>By {post.authorName}</span>
              {post.status === "draft" && <span className="rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-gold">Draft</span>}
            </div>
            {canEdit && (
              <div className="flex gap-2">
                <Link href={`/posts/${post.id}/edit`} className="secondary-button">
                  <Edit size={17} />
                  Edit
                </Link>
                <button type="button" className="danger-button" onClick={handleDelete}>
                  <Trash2 size={17} />
                  Delete
                </button>
              </div>
            )}
          </div>
          <h1 className="mt-5 text-3xl font-bold text-ink sm:text-4xl">{post.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {(post.tags || []).map((tag) => (
              <span key={tag} className="rounded-lg border border-stone-200 px-2 py-1 text-xs text-stone-600">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-7 whitespace-pre-line text-base leading-8 text-stone-700">{post.content}</div>
        </article>
      )}
    </main>
  );
}
