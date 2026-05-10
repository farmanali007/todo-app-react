/**
 * TodoItem — One row: checkbox, text or edit UI, Edit, Delete.
 *
 * PROPS:
 * - todo — This row's data.
 * - setTodos — Setter from App. We use it to toggle, delete, or rename THIS row by id.
 *
 * WHY handlers live here:
 * - Checkbox and buttons are in this file, so the functions that react to those controls
 *   live next to them. App does not need a separate handleToggle for every possible row — each
 *   TodoItem closes over its own `todo.id`.
 */

import { useState } from "react";

function TodoItem({ todo, setTodos }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(todo.text);

  function handleToggle() {
    setTodos((previousTodos) =>
      previousTodos.map((item) =>
        item.id === todo.id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  function handleDelete() {
    setTodos((previousTodos) =>
      previousTodos.filter((item) => item.id !== todo.id),
    );
  }

  function applyTextUpdate(newText) {
    setTodos((previousTodos) =>
      previousTodos.map((item) =>
        item.id === todo.id ? { ...item, text: newText } : item,
      ),
    );
  }

  function startEditing() {
    setDraftText(todo.text);
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftText(todo.text);
    setIsEditing(false);
  }

  function saveEditing() {
    const trimmed = draftText.trim();
    if (trimmed === "") {
      cancelEditing();
      return;
    }
    applyTextUpdate(trimmed);
    setIsEditing(false);
  }

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        aria-label={todo.completed ? "Mark as pending" : "Mark as completed"}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEditing();
              if (e.key === "Escape") cancelEditing();
            }}
            autoFocus
            aria-label="Edit todo text"
          />
          <div className="item-actions">
            <button type="button" onClick={saveEditing}>
              Save
            </button>
            <button type="button" onClick={cancelEditing}>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <div className="item-actions">
            <button type="button" onClick={startEditing}>
              Edit
            </button>
            <button type="button" className="danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
