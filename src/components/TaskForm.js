import React, { useEffect, useState } from "react";

export default function TaskForm({ addTask, updateTask, editingTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Both fields are required");
      return;
    }

    if (editingTask) {
      updateTask({ ...editingTask, title, description });
    } else {
      addTask({ title, description });
    }

    setTitle("");
    setDescription("");
    setError("");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{editingTask ? "Edit Task" : "Add Task"}</h3>

      {error && <p className="error">{error}</p>}

      <input
        className="input"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="input"
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="btn" type="submit">
        {editingTask ? "Update" : "Add"}
      </button>
    </form>
  );
}
