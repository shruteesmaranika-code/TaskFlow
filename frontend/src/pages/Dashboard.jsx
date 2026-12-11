import { Link } from "react-router-dom";

export default function Dashboard() {
  const stats = [
    { label: "Total Projects", value: 4, color: "#2563eb" },
    { label: "Total Tasks", value: 12, color: "#0f172a" },
    { label: "Pending", value: 5, color: "#d97706" },
    { label: "Completed", value: 7, color: "#16a34a" },
  ];

  const recentTasks = [
    { id: 1, title: "Design Login Screen", project: "TaskFlow UI", status: "Completed", priority: "High" },
    { id: 2, title: "Set up Express Health API", project: "Backend API", status: "In Progress", priority: "Medium" },
    { id: 3, title: "Create Database Schema", project: "Database Setup", status: "Pending", priority: "High" },
  ];

  return (
    <div style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <h1 style={{ margin: 0 }}>Dashboard</h1>
        <Link to="/tasks/new" style={{ padding: "10px 16px", backgroundColor: "#2563eb", color: "white", textDecoration: "none", borderRadius: "6px" }}>
          + Quick Create Task
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginTop: "24px" }}>
        {stats.map((item) => (
          <div key={item.label} style={{ padding: "16px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#fff" }}>
            <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>{item.label}</p>
            <h2 style={{ margin: "8px 0 0", color: item.color }}>{item.value}</h2>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "32px" }}>
        <h2>Recent Tasks</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {recentTasks.map((task) => (
            <div key={task.id} style={{ padding: "12px 16px", border: "1px solid #cbd5e1", borderRadius: "6px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", backgroundColor: "#fff" }}>
              <div>
                <strong>{task.title}</strong>
                <span style={{ marginLeft: "10px", color: "#64748b", fontSize: "14px" }}>({task.project})</span>
              </div>
              <div style={{ display: "flex", gap: "12px", fontSize: "14px" }}>
                <span>Priority: <strong>{task.priority}</strong></span>
                <span>Status: <strong>{task.status}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}