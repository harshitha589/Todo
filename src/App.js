import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import { useTodo } from "./todoProvider";

function Home() {
  const [text, setText] = useState("");
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();

  const submitHandler = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button>Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                marginLeft: "8px",
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function About() {
  return <h2 style={{ padding: "20px" }}>Simple React Todo App</h2>;
}

export default function App() {
  return (
    <>
      <nav style={{ padding: "10px", background: "black" }}>
        <Link to="/" style={{ color: "white", marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/about" style={{ color: "white" }}>
          About
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}
