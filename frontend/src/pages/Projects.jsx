import { useState } from "react";
import { Link } from "react-router-dom";

export default function Projects() {
  const [search, setSearch] = useState("");
  const [projects] = useState([
    { id: 1, name: "TaskFlow Web App", description: "Build React frontend and Express backend.", progress: 60 },
    { id: 2, name: "Database Design", description: "Set up Users, Projects, and Tasks tables.", progress: 40 },
    { id: 3, name: "Starter Deployment", description: "Deploy frontend and backend to cloud.", progress: 20 },
  ]);

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <h1 style={{ margin: 0 }}>Projects</h1>
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #94a3b8", minWidth: "220px" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", marginTop: "24px" }}>
        {filtered.map((project) => (
          <div key={project.id} style={{ padding: "18px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#fff", display: "flex", flexDirection: "column", gap: "10px" }}>
            <h3 style={{ margin: 0 }}>{project.name}</h3>
            <p style={{ margin: 0, color: "#475569", fontSize: "14px" }}>{project.description}</p>
            <div style={{ fontSize: "14px", color: "#0f172a" }}>
              Progress: <strong>{project.progress}%</strong>
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
              <Link to={`/projects/${project.id}`} style={{ padding: "6px 12px", backgroundColor: "#2563eb", color: "white", textDecoration: "none", borderRadius: "4px", fontSize: "14px" }}>
                Open
              </Link>
              <button onClick={() => alert(`Edit ${project.name} (Week 4 CRUD)`)} style={{ padding: "6px 12px", backgroundColor: "#e2e8f0", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "14px" }}>
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}