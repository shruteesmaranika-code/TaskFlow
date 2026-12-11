import { Link } from "react-router-dom";

export default function Tasks() {
  const tasks = [
    { id: 1, title: "Design Login Screen", status: "Completed", priority: "High", dueDate: "2026-12-04", assignee: "Rahul" },
    { id: 2, title: "Create Shared Navbar", status: "Completed", priority: "Medium", dueDate: "2026-12-03", assignee: "Priya" },
    { id: 3, title: "Set up Express /api/health", status: "In Progress", priority: "High", dueDate: "2026-12-06", assignee: "Amit" },
    { id: 4, title: "Prepare SQL Schema", status: "Pending", priority: "Medium", dueDate: "2026-12-07", assignee: "Unassigned" },
  ];

  return (
    <div style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <h1 style={{ margin: 0 }}>Task List / Board</h1>
        <Link to="/tasks/new" style={{ padding: "10px 16px", backgroundColor: "#2563eb", color: "white", textDecoration: "none", borderRadius: "6px" }}>
          + Create Task
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", marginTop: "24px" }}>
        {tasks.map((task) => (
          <div key={task.id} style={{ padding: "16px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#fff", display: "flex", flexDirection: "column", gap: "8px" }}>
            <h3 style={{ margin: 0 }}>{task.title}</h3>
            <div style={{ fontSize: "14px", color: "#475569" }}>Status: <strong>{task.status}</strong></div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Priority: <strong>{task.priority}</strong></div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Due Date: <strong>{task.dueDate}</strong></div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Assignee: <strong>{task.assignee}</strong></div>
            <Link to="/tasks/new" style={{ marginTop: "6px", color: "#2563eb", textDecoration: "none", fontSize: "14px" }}>
              Edit Task →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}