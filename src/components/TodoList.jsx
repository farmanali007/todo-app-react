/**
 * TodoList — Shows empty state OR maps todos to TodoItem.
 *
 * PROPS:
 * - todos — Filtered list from App (what should appear right now).
 * - hasAnyTodos — Whether the full list is empty (for message wording).
 * - setTodos — Passed to each TodoItem so row actions stay defined inside TodoItem.
 *
 * This file does not define add/toggle/delete — it only routes props so TodoItem can own row logic.
 */

import TodoItem from "./TodoItem.jsx";

function TodoList({ todos, hasAnyTodos, setTodos }) {
  if (todos.length === 0) {
    let message = "No todos yet. Add one above!";
    if (hasAnyTodos) {
      message = "No todos match this filter. Try another filter.";
    }
    return (
      <div className="empty-state">
        <p>{message}</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} setTodos={setTodos} />
      ))}
    </ul>
  );
}

export default TodoList;
