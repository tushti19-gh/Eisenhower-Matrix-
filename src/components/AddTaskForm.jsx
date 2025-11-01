import React, { useState } from "react";

/*
 AddTaskForm:
 - local form state for name + checkboxes
 - validates non-empty name
 - calls onAddTask prop with {name, urgent, important}
*/

export default function AddTaskForm({ onAddTask }) {
  const [name, setName] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [important, setImportant] = useState(false);

  function submit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      alert("Please enter a task name");
      return;
    }
    onAddTask({ name: trimmed, urgent, important });
    setName("");
    setUrgent(false);
    setImportant(false);
  }

  return (
    <form onSubmit={submit}>
      <div className="form-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a task..."
          style={{ flex: 1, padding: 8, borderRadius: 8, border: "1px solid #ddd" }}
        />
        <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} /> Urgent
        </label>
        <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <input type="checkbox" checked={important} onChange={(e) => setImportant(e.target.checked)} /> Important
        </label>
        <button className="btn" type="submit" style={{ background: "#4a90e2", color: "white" }}>Add</button>
      </div>
    </form>
  );
}
