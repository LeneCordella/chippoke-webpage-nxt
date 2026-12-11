"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { listPosts, createPost, deletePost } from "@/lib/posts";

export default function Teste() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");

  async function load() {
    setPosts(await listPosts());
  }

  async function handleCreate() {
    await createPost({
      title,
      slug: title.toLowerCase().trim().replace(/\s+/g, "-"),
      excerpt: "Resumo de teste",
      content: "Conteúdo de teste",
      category: "geral",
      status: "published",
      userId: user.$id,
    });
    setTitle("");
    load();
  }

  async function handleDelete(id) {
    await deletePost(id);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main>
      {user ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <button onClick={handleCreate}>Criar</button>
        </>
      ) : (
        <p>Faça login para criar postagens.</p>
      )}

      <ul>
        {posts.map((p) => (
          <li key={p.$id}>
            {p.title}
            {user?.$id === p.authorId && (
              <button onClick={() => handleDelete(p.$id)}>Apagar</button>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
