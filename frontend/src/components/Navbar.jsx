import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 24px",
      backgroundColor: "#1e293b",
      color: "white",
      flexWrap: "wrap",
      gap: "12px"
    }}>
      <h2 style={{ margin: 0, fontSize: "20px" }}>TaskFlow</h2>
      <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Dashboard</Link>
        <Link to="/projects" style={{ color: "white", textDecoration: "none" }}>Projects</Link>
        <Link to="/tasks" style={{ color: "white", textDecoration: "none" }}>Tasks</Link>
        <Link to="/login" style={{ color: "#38bdf8", textDecoration: "none" }}>Login</Link>
      </div>
    </nav>
  );
}