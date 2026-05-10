/**
 * FilterButtons — Switch between All / Completed / Pending.
 *
 * PROPS:
 * - currentFilter — Read-only; comes from App so the UI shows which filter is active.
 * - setFilter — Setter from App. We call it when the user clicks a button.
 *
 * WHY handlers live here:
 * - Each button's job is "set filter to X." That logic is trivial and only used in this file,
 *   so we define clicks here instead of shipping anonymous callbacks from App.jsx.
 */

function FilterButtons({ currentFilter, setFilter }) {
  return (
    <div className="filter-row" role="group" aria-label="Filter todos">
      <span>Show:</span>
      <button
        type="button"
        className={`filter-btn ${currentFilter === "all" ? "active" : ""}`}
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        type="button"
        className={`filter-btn ${currentFilter === "completed" ? "active" : ""}`}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
      <button
        type="button"
        className={`filter-btn ${currentFilter === "pending" ? "active" : ""}`}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>
    </div>
  );
}

export default FilterButtons;
