import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Post } from "../types";
import { getPostById, updatePost, deletePost } from "../assets/services/postService";
<link rel="stylesheet" href="styles.css" />


export default function PostDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        const data = await getPostById(Number(id));
        setPost(data);
      } catch (error) {
        console.error(error);
        setError("Erro ao buscar post");
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchPost();
  }, [id]);

  async function handleUpdate() {
    if (!post || !id) return;
    try {
      const updated = await updatePost(Number(id), {
        title: post.title,
        content: post.content,
      });
      setPost(updated);
      alert("Post atualizado com sucesso!");
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar post");
    }
  }

  async function handleDelete() {
    if (!id) return;
    try {
      await deletePost(Number(id));
      alert("Post deletado com sucesso!");
      navigate("/posts"); // volta para lista
    } catch (error) {
      console.error(error);
      alert("Erro ao deletar post");
    }
  }

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;
  if (!post) return <p>Post não encontrado</p>;

  return (
    <div className="container">
      <h2 className="title">Editar Post</h2>
      <input
        type="text"
        value={post.title}
        onChange={(e) => setPost({ ...post, title: e.target.value })}
      />
      <textarea
        value={post.content}
        onChange={(e) => setPost({ ...post, content: e.target.value })}
      />
      <br />
      <button onClick={handleUpdate} className="button button-save">Salvar alterações</button>
      <button onClick={handleDelete} className="button button-delete">Deletar</button>
     


    </div>
  );
}
