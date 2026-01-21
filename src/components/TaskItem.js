import React from "react";

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  return (
    <div className={`task ${task.completed ? "done" : ""}`}>
      <div onClick={() => onToggle(task.id)} className="taskText">
        <h4>{task.title}</h4>
        <p>{task.description}</p>
      </div>

      <div className="actions">
        <button onClick={() => onEdit(task)}>✏️</button>
        <button onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </div>
  );
}
