"use client";

import Image from "next/image";
import { Save, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loader from "@/components/Loader";
import { useAuth } from "@/context/AuthContext";
import { getAssetUrl } from "@/services/api";
import { userService } from "@/services/userService";

export default function ProfilePage() {
  const { user, updateStoredUser } = useAuth();
  const [form, setForm] = useState({ name: "", bio: "" });
  const [avatarFile, setAvatarFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await userService.getProfile();
        setForm({
          name: response.data.user.name || "",
          bio: response.data.user.bio || ""
        });
        updateStoredUser(response.data.user);
      } catch (apiError) {
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [updateStoredUser]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      const response = await userService.updateProfile(form);
      updateStoredUser(response.data.user);
      setMessage(response.message);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpload(event) {
    event.preventDefault();

    if (!avatarFile) {
      setError("Choose an image first.");
      return;
    }

    setError("");
    setMessage("");
    setSaving(true);

    try {
      const response = await userService.uploadAvatar(avatarFile);
      updateStoredUser(response.data.user);
      setMessage(response.message);
      setAvatarFile(null);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <ProtectedRoute>
      <main className="page-shell max-w-4xl">
        <section className="mb-6">
          <p className="text-sm font-semibold uppercase text-gold">Profile</p>
          <h1 className="mt-2 text-3xl font-bold text-ink">Account Details</h1>
        </section>

        {loading && <Loader label="Loading profile" />}
        {!loading && (
          <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
            <section className="surface p-5">
              <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-lg bg-skyglass text-4xl font-bold text-moss">
                {user?.avatar ? (
                  <Image src={getAssetUrl(user.avatar)} alt={user.name} width={128} height={128} className="h-full w-full object-cover" />
                ) : (
                  user?.name?.slice(0, 1) || "U"
                )}
              </div>
              <form className="mt-5 space-y-3" onSubmit={handleUpload}>
                <input
                  type="file"
                  accept="image/*"
                  className="field"
                  onChange={(event) => setAvatarFile(event.target.files?.[0] || null)}
                />
                <button type="submit" className="secondary-button w-full" disabled={saving}>
                  <Upload size={18} />
                  Upload
                </button>
              </form>
            </section>

            <form className="surface space-y-5 p-5" onSubmit={handleProfileSubmit}>
              {message && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-moss">{message}</p>}
              {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-coral">{error}</p>}
              <div className="space-y-2">
                <label className="label" htmlFor="name">
                  Name
                </label>
                <input id="name" name="name" className="field" value={form.name} onChange={updateField} required minLength={2} />
              </div>
              <div className="space-y-2">
                <label className="label" htmlFor="bio">
                  Bio
                </label>
                <textarea id="bio" name="bio" className="field min-h-32 resize-y" value={form.bio} onChange={updateField} maxLength={500} />
              </div>
              <button type="submit" className="primary-button" disabled={saving}>
                <Save size={18} />
                {saving ? "Saving" : "Save Profile"}
              </button>
            </form>
          </div>
        )}
      </main>
    </ProtectedRoute>
  );
}
