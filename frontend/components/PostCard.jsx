import Link from "next/link";
import { CalendarDays, Edit, FileText, Tag, Trash2 } from "lucide-react";
import { formatDate } from "@/utils/formatDate";

export default function PostCard({ post, showActions = false, onDelete }) {
  return (
    <article className="surface flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1 rounded-lg bg-skyglass px-2.5 py-1 text-xs font-semibold text-moss">
          <Tag size={14} />
          {post.category}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-stone-500">
          <CalendarDays size={14} />
          {formatDate(post.updatedAt)}
        </span>
      </div>

      <Link href={`/posts/${post.id}`} className="mt-4 block">
        <h2 className="text-xl font-bold text-ink transition hover:text-moss">{post.title}</h2>
      </Link>
      <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">{post.excerpt}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {(post.tags || []).map((tag) => (
          <span key={tag} className="rounded-lg border border-stone-200 px-2 py-1 text-xs text-stone-600">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/posts/${post.id}`} className="secondary-button">
          <FileText size={17} />
          Read
        </Link>
        {showActions && (
          <div className="flex gap-2">
            <Link href={`/posts/${post.id}/edit`} className="secondary-button" title="Edit post">
              <Edit size={17} />
            </Link>
            <button type="button" className="danger-button px-3" onClick={() => onDelete?.(post.id)} title="Delete post">
              <Trash2 size={17} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
