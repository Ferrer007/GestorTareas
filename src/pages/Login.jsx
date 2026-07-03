import { useState } from "react";
import { loginWithEmail, registerWithEmail } from "../services/authService";
import Swal from "sweetalert2";
import "../App.css";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      Swal.fire("Atención", "Completa correo y contraseña", "warning");
      return;
    }

    setLoading(true);

    try {
      if (isRegistering) {
        await registerWithEmail(email.trim(), password);
      } else {
        await loginWithEmail(email.trim(), password);
      }
    } catch (error) {
      Swal.fire("Error", traducirErrorFirebase(error.code), "error");
    } finally {
      setLoading(false);
    }
  };

  const traducirErrorFirebase = (code) => {
    switch (code) {
      case "auth/email-already-in-use":
        return "Ese correo ya está registrado.";
      case "auth/invalid-email":
        return "Correo no válido.";
      case "auth/weak-password":
        return "La contraseña debe tener al menos 6 caracteres.";
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Correo o contraseña incorrectos.";
      default:
        return "Ocurrió un error. Intenta de nuevo.";
    }
  };

  return (
    <div className="login-wrapper">
      <div className="glass-container">
        <h1>{isRegistering ? "Crear cuenta" : "Iniciar sesión"}</h1>

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Cargando..."
              : isRegistering
              ? "Registrarme"
              : "Entrar"}
          </button>
        </form>

        <p
          className="login-toggle"
          onClick={() => setIsRegistering(!isRegistering)}
        >
          {isRegistering
            ? "¿Ya tienes cuenta? Inicia sesión"
            : "¿No tienes cuenta? Regístrate"}
        </p>
      </div>
    </div>
  );
};