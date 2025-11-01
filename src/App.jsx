import React, { useEffect, useState } from "react";
import AddTaskForm from "./components/addTaskForm";
import Quadrant from "./components/Quadrant";

/*
 App responsibilities:
 - keep the tasks state (single source of truth)
 - persist to localStorage
 - functions to add/delete/move tasks
*/

const LOCAL_KEY = "eisenhower_tasks_v1";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    // initialize from localStorage if available
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  // Persist tasks -> localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // add a new task object { id, name, urgent, important, createdAt }
  function handleAddTask({ name, urgent, important }) {
    const newTask = {
      id: Date.now().toString(),
      name,
      urgent: !!urgent,
      important: !!important,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  }

  // delete by id
  function handleDelete(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  // move: update urgent/important flags for a task
  function handleUpdate(id, fields) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...fields } : t));
  }

  // derived lists for each quadrant (keeps rendering simple)
  const q1 = tasks.filter(t => t.urgent && t.important);
  const q2 = tasks.filter(t => !t.urgent && t.important);
  const q3 = tasks.filter(t => t.urgent && !t.important);
  const q4 = tasks.filter(t => !t.urgent && !t.important);

  return (
    <div className="app">
      <div className="header">
        <div>
          <h1 className="title">Eisenhower Matrix</h1>
          <div className="sub">Categorize tasks by Urgent vs Important</div>
        </div>
        <div className="controls">
          <div className="sub">Tasks: {tasks.length}</div>
        </div>
      </div>

      <AddTaskForm onAddTask={handleAddTask} />

      <div className="matrix">
        <Quadrant title="Urgent & Important" tasks={q1} onDelete={handleDelete} onUpdate={handleUpdate} />
        <Quadrant title="Not Urgent but Important" tasks={q2} onDelete={handleDelete} onUpdate={handleUpdate} />
        <Quadrant title="Urgent but Not Important" tasks={q3} onDelete={handleDelete} onUpdate={handleUpdate} />
        <Quadrant title="Not Urgent & Not Important" tasks={q4} onDelete={handleDelete} onUpdate={handleUpdate} />
      </div>

      <div className="footer">
        <div>Built with React • Local storage</div>
        <div>Tip: click edit to move a task between quadrants</div>
      </div>
    </div>
  );
}
