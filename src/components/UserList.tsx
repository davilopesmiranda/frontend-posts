import { useEffect, useState } from "react";
import type { User } from "../types";
import { getUsers, createUser, updateUser, deleteUser } from "../assets/services/userService";


export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function loadUsers() {
    const data = await getUsers();
    setUsers(data);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const newUser = await createUser({ name, email, password });
    setUsers([...users, newUser]);
    setName(""); setEmail(""); setPassword("");
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editingUser) return;
    const updated = await updateUser(editingUser.id, { name, email, password });
    setUsers(users.map(u => u.id === updated.id ? updated : u));
    setEditingUser(null);
    setName(""); setEmail(""); setPassword("");
  }

  async function handleDelete(id: number) {
    await deleteUser(id);
    setUsers(users.filter(u => u.id !== id));
  }

  function startEdit(user: User) {
    setEditingUser(user);
    setName(user.name);
    setEmail(user.email);
    setPassword("");
  }

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Gerenciar Usuários</h2>

      <form onSubmit={editingUser ? handleUpdate : handleCreate}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required={!editingUser} // senha obrigatória só no cadastro
        />
        <button type="submit">{editingUser ? "Atualizar" : "Criar"}</button>
      </form>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
            <button onClick={() => startEdit(user)}>Editar</button>
            <button onClick={() => handleDelete(user.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
