import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/auth/register", { name, email, password });
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en el registro");
    }
  }

  return (
    <div className="login-wrap">
      <form className="login-form" onSubmit={handleRegister}>
        <h1>Registrarse</h1>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button className="btn">Registrarse</button>

        <button
          type="button"
          className="btn"
          style={{ background: "#555", marginTop: "8px" }}
          onClick={() => navigate("/")}
        >
          Ya tengo una cuenta
        </button>
      </form>
    </div>
  );
}
