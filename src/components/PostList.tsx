import { useEffect, useState } from "react";
import type { Post } from "../types";
import { getPosts } from "../assets/services/postService";
import { Link } from "react-router-dom";

export default function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(5);

  async function loadPosts() {
    const data = await getPosts();
    setPosts(data);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  const startIndex = (page - 1) * pageSize;
  const paginatedPosts = posts.slice(startIndex, startIndex + pageSize);

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Lista de Posts</h2>
      <ul>
        {paginatedPosts.map(post => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>
              <strong>{post.title}</strong>
            </Link>
            <p>{post.content}</p>
          </li>
        ))}
      </ul>

      <div>
         {/* Link para criar novo post */}
      <Link to="/posts/new" style={{ display: "block", marginBottom: "1rem" }}>
        ➕ Novo Post
      </Link>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button>
        <span> Página {page} </span>
        <button disabled={startIndex + pageSize >= posts.length} onClick={() => setPage(page + 1)}>Próxima</button>
      </div>
    </div>
  );
}
