import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "todos_v1";

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function App() {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const remaining = useMemo(() => todos.filter((t) => !t.done).length, [todos]);

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "completed") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  function addTodo() {
    const value = text.trim();
    if (!value) return;

    const newTodo = {
      id: uid(),
      title: value,
      done: false,
      createdAt: Date.now(),
    };

    setTodos((prev) => [newTodo, ...prev]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.done));
  }

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <h1>My Todo App</h1>
          <p className="sub">React To-Do (filters + localStorage)</p>
        </header>

        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            addTodo();
          }}
        >
          <input
            className="input"
            type="text"
            placeholder="Add a task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn primary" type="submit">
            Add
          </button>
        </form>

        <div className="toolbar">
          <div className="filters">
            <button
              type="button"
              className={`chip ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={`chip ${filter === "active" ? "active" : ""}`}
              onClick={() => setFilter("active")}
            >
              Active
            </button>
            <button
              type="button"
              className={`chip ${filter === "completed" ? "active" : ""}`}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>

          <div className="meta">
            <span>{remaining} left</span>
            <button className="btn ghost" type="button" onClick={clearCompleted}>
              Clear completed
            </button>
          </div>
        </div>

        <ul className="list">
          {filteredTodos.length === 0 ? (
            <li className="empty">No tasks here 👌</li>
          ) : (
            filteredTodos.map((todo) => (
              <li key={todo.id} className={`item ${todo.done ? "done" : ""}`}>
                <label className="left">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className="title">{todo.title}</span>
                </label>

                <button
                  className="btn danger"
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}





