import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../assets/services/postService";
import type { Post } from "../types";
<link rel="stylesheet" href="styles.css" />


export default function CreatePost() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const newPost: Partial<Post> = { title, content };
      const created = await createPost(newPost);
      alert("Post criado com sucesso!");
      navigate(`/posts/${created.id}`); // ✅ corrigido
    } catch (err) {
      console.error(err);
      setError("Erro ao criar post");
    }
  }

  return (
    <div  className="input-text">
      <h2>Novo Post</h2>
      {error && <p  className="input-text">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Conteúdo"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <br />
        <button type="submit">Criar</button>
      </form>
    </div>
  );
}