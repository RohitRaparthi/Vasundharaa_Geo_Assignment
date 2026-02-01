import { useState } from "react";
import "./search.css";

const NAMES = [
  "Rohit Sharma",
  "Rahul Dravid",
  "Rohan Mehta",
  "Aarohi Patel",
  "Mohit Verma",
  "Harshit Singh"
];

export default function SearchList() {
  const [query, setQuery] = useState("");

  const filtered = NAMES.filter(name =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  const highlight = text => {
    if (!query.trim()) return text;

    return text
      .split(new RegExp(`(${query})`, "gi"))
      .map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <span key={i} className="highlight">
            {part}
          </span>
        ) : (
          part
        )
      );
  };

  return (
    <section>
      <h2>Live Search</h2>

      <input
        placeholder="Search names"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <p className="count">
        Results: {filtered.length}
      </p>

      {filtered.length === 0 && (
        <p className="no-results">No matches found</p>
      )}

      {filtered.map(name => (
        <div key={name} className="search-item">
          {highlight(name)}
        </div>
      ))}
    </section>
  );
}
