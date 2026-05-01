import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../assets/context/authContext";
import { login } from "../assets/services/authService";
 import { Link } from "react-router-dom";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setToken } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const token = await login(email, password);
      setToken(token);
      localStorage.setItem("token", token);
      navigate("/posts");
    } catch (err) {
      alert("Login falhou!");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <button type="submit">Entrar</button>
     
      <p>
       Não tem conta? <Link to="/signup">Cadastre-se aqui</Link>
      </p>
      
    </form>
    
  );
}
