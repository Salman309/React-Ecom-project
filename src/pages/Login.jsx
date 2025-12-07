
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Login.css"; 

export default function Login() {
  const { loginWithEmail, loginWithGoogle, loginWithGithub } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      await loginWithEmail(email, password);
      navigate("/dashboard");
    } catch (error) {
      setErr(error.message);
    }
  };

  const socialLogin = async (provider) => {
    try {
      await provider();
      navigate("/dashboard");
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>

        {err && <p className="error">{err}</p>}

        <form onSubmit={handleEmailLogin} className="login-form">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />

          <button type="submit" className="btn primary-btn">Login</button>
        </form>

        <hr className="divider" />

        <button onClick={() => socialLogin(loginWithGoogle)} className="btn google-btn">
          Continue with Google
        </button>

        <button onClick={() => socialLogin(loginWithGithub)} className="btn github-btn">
          Continue with GitHub
        </button>

        <p className="register-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
