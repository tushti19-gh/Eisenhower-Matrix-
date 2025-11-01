import React from "react";
import TaskCard from "./TaskCard";

/*
 Quadrant:
 - shows a title and maps tasks -> TaskCard
 - passes delete/update handlers down
*/

export default function Quadrant({ title, tasks, onDelete, onUpdate }) {
  return (
    <div className="quadrant">
      <h3>{title}</h3>
      <ul className="task-list">
        {tasks.length === 0 && <div style={{ color: "#888" }}>No tasks</div>}
        {tasks.map(task => (
          <li key={task.id}>
            <TaskCard task={task} onDelete={onDelete} onUpdate={onUpdate} />
          </li>
        ))}
      </ul>
    </div>
  );
}
