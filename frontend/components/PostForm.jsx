"use client";

import { Save } from "lucide-react";
import { useState } from "react";

const emptyPost = {
  title: "",
  content: "",
  category: "General",
  tags: "",
  status: "published"
};

export default function PostForm({ initialPost, submitLabel = "Save post", onSubmit }) {
  const [form, setForm] = useState(() => ({
    ...emptyPost,
    ...initialPost,
    tags: Array.isArray(initialPost?.tags) ? initialPost.tags.join(", ") : initialPost?.tags || ""
  }));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      await onSubmit({
        ...form,
        tags: form.tags
      });
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="surface space-y-5 p-5" onSubmit={handleSubmit}>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}

      <div className="space-y-2">
        <label className="label" htmlFor="title">
          Title
        </label>
        <input id="title" name="title" className="field" value={form.title} onChange={updateField} required minLength={3} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label className="label" htmlFor="category">
            Category
          </label>
          <input id="category" name="category" className="field" value={form.category} onChange={updateField} />
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="status">
            Status
          </label>
          <select id="status" name="status" className="field" value={form.status} onChange={updateField}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="label" htmlFor="tags">
          Tags
        </label>
        <input id="tags" name="tags" className="field" value={form.tags} onChange={updateField} placeholder="node, express, notes" />
      </div>

      <div className="space-y-2">
        <label className="label" htmlFor="content">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          className="field min-h-72 resize-y leading-6"
          value={form.content}
          onChange={updateField}
          required
          minLength={10}
        />
      </div>

      <button type="submit" className="primary-button" disabled={saving}>
        <Save size={18} />
        {saving ? "Saving" : submitLabel}
      </button>
    </form>
  );
}
