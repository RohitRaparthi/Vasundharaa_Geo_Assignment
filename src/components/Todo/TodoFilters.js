export default function FilterControls({ filter, setFilter }) {
  return (
    <div className="filter-row">
      {["all", "active", "completed"].map(f => (
        <button
          key={f}
          className={filter === f ? "active-filter" : ""}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
