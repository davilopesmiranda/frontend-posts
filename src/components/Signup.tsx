import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../assets/services/authService";
<link rel="stylesheet" href="styles.css" />

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 //const { setToken } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const user = await signup(name, email, password);
      alert(`Usuário ${user.name} criado com sucesso!`);
      // Opcional: já fazer login automático após signup
      // const token = await login(email, password);
      // setToken(token);
      navigate("/login");
    } catch (error) {
      alert("Erro ao criar usuário. Verifique os dados.");
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Cadastro</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Senha:</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
