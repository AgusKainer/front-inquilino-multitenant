import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword } from "../services/api";
import "../App.css"; // Reusing main css for now

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(username, password);
      navigate("/admin");
    } catch (error) {
      setError(error.message);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotMessage("");
    try {
      await forgotPassword(forgotEmail);
      setForgotMessage(
        "✅ Se envió el enlace de recuperación a tu email si existe.",
      );
    } catch (error) {
      setForgotMessage(`❌ ${error.message}`);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "85vh",
      }}
    >
      <div
        className="card"
        style={{
          maxWidth: "420px",
          width: "100%",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "4px",
            background: "var(--accent-gradient)",
          }}
        ></div>

        <h2
          style={{
            fontSize: "2.2rem",
            marginBottom: "0.5rem",
            fontWeight: "800",
            background: "var(--accent-gradient)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Bienvenido
        </h2>
        <p
          style={{
            color: "var(--text-secondary)",
            marginBottom: "2.5rem",
            fontSize: "1.1rem",
          }}
        >
          Acceso Administrativo
        </p>

        {error && (
          <div
            style={{
              marginBottom: "1.5rem",
              padding: "0.8rem",
              borderRadius: "12px",
              background: "rgba(239, 68, 68, 0.1)",
              color: "#ef4444",
              fontSize: "0.9rem",
              border: "1px solid rgba(239, 68, 68, 0.1)",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario</label>
            <input
              type="text"
              placeholder="Ej: admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            style={{ width: "100%", marginTop: "1rem", padding: "1rem" }}
          >
            Entrar al Sistema
          </button>
          <div style={{ marginTop: "1.5rem" }}>
            <Link
              to="/register"
              style={{ fontSize: "0.9rem", fontWeight: "600", color: "white" }}
            >
              ¿No tienes una cuenta? Registrate aquí
            </Link>
            <br />
            <button
              type="button"
              onClick={() => setShowForgot(!showForgot)}
              style={{
                fontSize: "0.9rem",
                fontWeight: "600",
                color: "var(--accent-color)",
                background: "none",
                border: "none",
                cursor: "pointer",
                marginTop: "0.5rem",
              }}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>
        </form>

        {showForgot && (
          <div
            style={{
              marginTop: "2rem",
              padding: "1.5rem",
              borderRadius: "12px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <h3 style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>
              Recuperar Contraseña
            </h3>
            <form onSubmit={handleForgotPassword}>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="tuemail@ejemplo.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                style={{ width: "100%", marginTop: "1rem", padding: "0.8rem" }}
              >
                Enviar Enlace de Recuperación
              </button>
            </form>
            {forgotMessage && (
              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.8rem",
                  borderRadius: "8px",
                  background: forgotMessage.includes("✅")
                    ? "rgba(34, 197, 94, 0.1)"
                    : "rgba(239, 68, 68, 0.1)",
                  color: forgotMessage.includes("✅") ? "#22c55e" : "#ef4444",
                  fontSize: "0.9rem",
                }}
              >
                {forgotMessage}
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowForgot(false)}
              style={{
                marginTop: "1rem",
                fontSize: "0.9rem",
                color: "var(--accent-color)",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
