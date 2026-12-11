import { Link, useParams } from "react-router-dom";

export default function ProjectDetails() {
  const { id } = useParams();

  const project = {
    id,
    name: `TaskFlow Project #${id}`,
    description: "Foundation setup for UI screens, Express API, and database schema.",
    progress: "60% (3 of 5 tasks completed)",
  };

  const tasks = [
    { id: 101, title: "Create Navbar and Routes", status: "Completed", priority: "High" },
    { id: 102, title: "Build Project List UI", status: "In Progress", priority: "Medium" },
    { id: 103, title: "Test /api/health in Postman", status: "Pending", priority: "High" },
  ];

  return (
    <div style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
      <Link to="/projects" style={{ color: "#2563eb", textDecoration: "none", fontSize: "14px" }}>← Back to Projects</Link>
      <div style={{ marginTop: "12px", padding: "20px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <h1 style={{ margin: 0 }}>{project.name}</h1>
          <Link to="/tasks/new" style={{ padding: "8px 14px", backgroundColor: "#2563eb", color: "white", textDecoration: "none", borderRadius: "6px", fontSize: "14px" }}>
            + Add Task
          </Link>
        </div>
        <p style={{ color: "#475569", marginTop: "10px" }}>{project.description}</p>
        <p style={{ margin: 0, fontWeight: "bold", color: "#16a34a" }}>Progress Summary: {project.progress}</p>
      </div>

      <h2 style={{ marginTop: "28px" }}>Project Tasks</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {tasks.map((task) => (
          <div key={task.id} style={{ padding: "12px 16px", border: "1px solid #cbd5e1", borderRadius: "6px", backgroundColor: "#fff", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
            <strong>{task.title}</strong>
            <div style={{ display: "flex", gap: "14px", fontSize: "14px" }}>
              <span>Priority: <strong>{task.priority}</strong></span>
              <span>Status: <strong>{task.status}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}