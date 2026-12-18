"use client";
import { useState } from "react";
import { createPost } from "@/lib/posts";
import { useAuth } from "@/providers/AuthProvider";
import { CATEGORIES, STATUSES } from "@/lib/categories";
import styles from "./PostForm.module.css";
import { useTranslations } from "next-intl";

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

const EMPTY_POST = {
  title: "",
  slug: "",
  excerpt: "",
  category: CATEGORIES[0].value,
  status: STATUSES[0].value,
  content: "",
};

export default function PostForm({ onPostCreated }) {
  const { user, loading } = useAuth();
  const [form, setForm] = useState(EMPTY_POST);
  const [slugEdited, setSlugEdited] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const t = useTranslations("PostForm");

  function setField(field, value) {
    setForm((prevForm) => ({ ...prevForm, [field]: value }));
  }

  function handleTitle(value) {
    setForm((prevForm) => ({
      ...prevForm,
      title: value,
      slug: slugEdited ? prevForm.slug : slugify(value),
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.slug) {
      setError("Slug can't be empty.");
      return;
    }

    setSaving(true);
    try {
      const post = await createPost({ ...form, userId: user.$id });
      setSuccess(
        form.status === "published"
          ? "Post published successfully!"
          : "Post saved as draft.",
      );
      setForm(EMPTY_POST);
      setSlugEdited(false);
      onPostCreated?.(post);
    } catch (err) {
      // duplicate slug may fall here
      console.error(err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <p>{t("mustBeLoggedIn")}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label className={styles.field}>
        {t("title")}
        <input
          required
          maxLength={255}
          value={form.title}
          onChange={(e) => handleTitle(e.target.value)}
        />
      </label>

      <label className={styles.field}>
        {t("slug")}
        <input
          required
          maxLength={255}
          value={form.slug}
          onChange={(e) => {
            setSlugEdited(true);
            setField("slug", slugify(e.target.value));
          }}
        />
        <span className={styles.hint}>
          Post address: /blog/{form.slug || "my-title"}
        </span>
      </label>

      <div className={styles.row}>
        <label className={styles.field}>
          {t("category")}
          <select
            value={form.category}
            onChange={(e) => setField("category", e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          {t("status")}
          <select
            value={form.status}
            onChange={(e) => setField("status", e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className={styles.field}>
        {t("excerpt")}
        <textarea
          rows={2}
          maxLength={300}
          value={form.excerpt}
          onChange={(e) => setField("excerpt", e.target.value)}
        />
        <span className={styles.hint}>{form.excerpt.length}/300</span>
      </label>

      <label className={styles.field}>
        {t("content")}
        <textarea
          required
          rows={12}
          value={form.content}
          onChange={(e) => setField("content", e.target.value)}
        />
      </label>

      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      <button type="submit" className={styles.button} disabled={saving}>
        {saving ? t("saving") : t("savePost")}
      </button>
    </form>
  );
}
