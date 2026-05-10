/**
 * TodoForm — Add new todos.
 *
 * PROPS:
 * - setTodos — React state setter from App. We call it to append a new todo object.
 *
 * WHY handlers live here:
 * - This component is the only place the "Add" form exists, so the submit handler belongs here.
 * - App does not need to know the shape of a new todo beyond what we build here (id, text, completed).
 */

import { useState } from "react";

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return String(Date.now()) + "-" + String(Math.random()).slice(2);
}

function TodoForm({ setTodos }) {
  const [inputValue, setInputValue] = useState("");

  /**
   * Defined in THIS component because only this form submits new items.
   * setTodos accepts a function so we always merge into the latest list (safe if updates batch).
   */
  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = inputValue.trim();
    if (trimmed === "") {
      return;
    }

    setTodos((previousTodos) => [
      ...previousTodos,
      { id: createId(), text: trimmed, completed: false },
    ]);

    setInputValue("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} aria-label="Add a new todo">
      <input
        type="text"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        autoComplete="off"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
