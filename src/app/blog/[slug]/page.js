"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";

export default function PostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(undefined); // undefined = carregando, null = não existe
  const [error, setError] = useState("");

  useEffect(() => {
    getPostBySlug(slug)
      .then(setPost)
      .catch((err) => {
        setError(err.message);
        setPost(null);
      });
  }, [slug]);

  if (post === undefined) return <p>Carregando...</p>;
  if (error) return <p style={{ color: "crimson" }}>Erro: {error}</p>;
  if (post === null || post.status !== "published") {
    return <p>Postagem não encontrada.</p>;
  }

  return (
    <main>
      <h1>{post.title}</h1>
      <small>{new Date(post.$createdAt).toLocaleDateString("pt-BR")}</small>
      <article style={{ whiteSpace: "pre-wrap", marginTop: 16 }}>
        {post.content}
      </article>
      <p style={{ marginTop: 24 }}>
        <Link href="/">← Voltar</Link>
      </p>
    </main>
  );
}
