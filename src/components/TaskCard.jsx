import React, { useState } from "react";

/*
 TaskCard responsibilities:
 - display task name
 - allow delete
 - allow quick edit to toggle urgent/important (so you can "move" it)
*/

export default function TaskCard({ task, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(task.name);

  function save() {
    if (!name.trim()) {
      alert("Task name required");
      return;
    }
    onUpdate(task.id, { name: name.trim() });
    setEditing(false);
  }

  return (
    <div className="task-card">
      <div className="task-name">
        {editing ? (
          <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding:6, borderRadius:6 }} />
        ) : (
          <div>{task.name}</div>
        )}
        <div style={{ color: "#666", fontSize: "0.8rem", marginTop: 4 }}>
          <span style={{ marginRight: 8 }}>Urgent: {task.urgent ? "Yes" : "No"}</span>
          <span>Important: {task.important ? "Yes" : "No"}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {editing ? (
          <>
            <button className="btn btn-small" onClick={save}>Save</button>
            <button className="btn btn-small" onClick={() => { setName(task.name); setEditing(false); }}>Cancel</button>
          </>
        ) : (
          <>
            <button
              className="btn btn-small"
              onClick={() => setEditing(true)}
              title="Edit name"
            >
              Edit
            </button>

            <button
              className="btn btn-small"
              onClick={() => onUpdate(task.id, { urgent: !task.urgent })}
              title="Toggle Urgent"
            >
              {task.urgent ? "Mark Not Urgent" : "Mark Urgent"}
            </button>

            <button
              className="btn btn-small"
              onClick={() => onUpdate(task.id, { important: !task.important })}
              title="Toggle Important"
            >
              {task.important ? "Mark Not Important" : "Mark Important"}
            </button>

            <button className="btn btn-small btn-danger" onClick={() => onDelete(task.id)}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
}
