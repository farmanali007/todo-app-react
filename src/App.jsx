/**
 * App.jsx — Owns shared STATE only (todos, filter) + localStorage sync.
 *
 * We do NOT define add/toggle/delete/edit/filter handlers here anymore.
 * Each child component defines the functions it needs, using the setters we pass as props.
 * That way, the code that says "what happens when you click Add" lives next to the Add form.
 *
 * App still must own `todos` and `filter` because many components read the same data — that is
 * "lifting state up." What changes is we pass `setTodos` / `setFilter` instead of custom wrapper functions.
 */

import { useEffect, useState } from "react";

import "./App.css";
import FilterButtons from "./components/FilterButtons.jsx";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";

const STORAGE_KEY = "todo-app-react-todos";

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch {
      console.warn("Could not read todos from localStorage; starting fresh.");
      return [];
    }
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.warn("Could not save todos (storage full or disabled?)", e);
    }
  }, [todos]);

  let visibleTodos = todos;
  if (filter === "completed") {
    visibleTodos = todos.filter((t) => t.completed);
  } else if (filter === "pending") {
    visibleTodos = todos.filter((t) => !t.completed);
  }

  return (
    <div className="app">
      <h1 className="app-title">My Todo List</h1>

      {/* TodoForm defines "add todo" logic inside TodoForm using setTodos */}
      <TodoForm setTodos={setTodos} />

      {/* FilterButtons defines click behavior using setFilter */}
      <FilterButtons currentFilter={filter} setFilter={setFilter} />

      {/* TodoList passes setTodos to each TodoItem; row-level logic lives in TodoItem */}
      <TodoList
        todos={visibleTodos}
        hasAnyTodos={todos.length > 0}
        setTodos={setTodos}
      />
    </div>
  );
}

export default App;
