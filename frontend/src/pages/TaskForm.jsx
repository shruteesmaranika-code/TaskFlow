import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TaskForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [project, setProject] = useState("TaskFlow Web App");
  const [assignee, setAssignee] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) {
      alert("Please enter a task title.");
      return;
    }
    alert(`Task "${title}" saved! (Placeholder UI)`);
    navigate("/tasks");
  };

  return (
    <div style={{ maxWidth: "550px", margin: "32px auto", padding: "24px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#fff" }}>
      <h2 style={{ marginTop: 0 }}>Create / Edit Task</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input
          type="text"
          placeholder="Task Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #94a3b8" }}
        />
        <textarea
          placeholder="Task Description"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #94a3b8" }}
        />
        <label style={{ fontSize: "14px" }}>
          Project:
          <select value={project} onChange={(e) => setProject(e.target.value)} style={{ width: "100%", padding: "8px", marginTop: "4px" }}>
            <option value="TaskFlow Web App">TaskFlow Web App</option>
            <option value="Database Design">Database Design</option>
            <option value="Starter Deployment">Starter Deployment</option>
          </select>
        </label>
        <label style={{ fontSize: "14px" }}>
          Assignee (Optional):
          <select value={assignee} onChange={(e) => setAssignee(e.target.value)} style={{ width: "100%", padding: "8px", marginTop: "4px" }}>
            <option value="">Unassigned</option>
            <option value="Rahul">Rahul</option>
            <option value="Priya">Priya</option>
            <option value="Amit">Amit</option>
          </select>
        </label>
        <label style={{ fontSize: "14px" }}>
          Due Date:
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={{ width: "100%", padding: "8px", marginTop: "4px", boxSizing: "border-box" }} />
        </label>
        <div style={{ display: "flex", gap: "12px" }}>
          <label style={{ flex: 1, fontSize: "14px" }}>
            Priority:
            <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ width: "100%", padding: "8px", marginTop: "4px" }}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>
          <label style={{ flex: 1, fontSize: "14px" }}>
            Status:
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: "100%", padding: "8px", marginTop: "4px" }}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </label>
        </div>
        <button type="submit" style={{ padding: "10px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginTop: "8px" }}>
          Save Task
        </button>
      </form>
    </div>
  );
}