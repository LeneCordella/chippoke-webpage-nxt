"use client";
import { useEffect, useState } from "react";
import { listPosts } from "@/lib/posts"; // use o mesmo caminho do PostForm
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function PostList({ category, limit = 10 }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const t = useTranslations("PostList");

  useEffect(() => {
    listPosts({ category, limit })
      .then((rows) => {
        console.log("Loaded posts:", rows);
        setPosts(rows);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [category, limit]);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p style={{ color: "crimson" }}>Erro: {error}</p>;
  if (posts.length === 0) return <p>{t("noPosts")}</p>;

  return (
    <ul>
      {posts.map((p) => (
        <li key={p.$id}>
          <h3>
            <Link href={`/blog/${p.slug}`}>{p.title}</Link>
          </h3>
          <p>
            <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            {p.excerpt}
          </p>
        </li>
      ))}
    </ul>
  );
}
