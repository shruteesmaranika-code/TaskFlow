import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isRegister && !name)) {
      setMessage("Please fill in all required fields.");
      return;
    }
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }
    setMessage("");
    navigate("/");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "24px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#fff" }}>
      <h2 style={{ marginTop: 0 }}>{isRegister ? "Register" : "Login"} to TaskFlow</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {isRegister && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: "10px", borderRadius: "4px", border: "1px solid #94a3b8" }}
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #94a3b8" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #94a3b8" }}
        />
        {message && (
          <p style={{ color: "red", margin: 0, fontSize: "14px" }}>{message}</p>
        )}
        <button type="submit" style={{ padding: "10px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          {isRegister ? "Create Account" : "Sign In"}
        </button>
      </form>
      <button
        onClick={() => { setIsRegister(!isRegister); setMessage(""); }}
        style={{ marginTop: "12px", background: "none", border: "none", color: "#2563eb", cursor: "pointer", padding: 0 }}
      >
        {isRegister ? "Already have an account? Login" : "New here? Register"}
      </button>
    </div>
  );
}