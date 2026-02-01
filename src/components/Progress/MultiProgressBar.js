import { useState } from "react";
import "./progress.css";

export default function MultiProgressBar() {
  const [values, setValues] = useState([20, 30, 10]);

  const clamp = v => Math.min(100, Math.max(0, v));

  const totalUsed = values.reduce((a, b) => a + b, 0);
  const remaining = Math.max(0, 100 - totalUsed);

  return (
    <section>
      <h2>Progress Bar</h2>

      <div className="progress-inputs">
        {values.map((v, i) => (
          <input
            key={i}
            type="number"
            value={v}
            onChange={e => {
              const copy = [...values];
              copy[i] = clamp(Number(e.target.value));
              setValues(copy);
            }}
          />
        ))}
      </div>

      <div className="segmented-bar">
        <div className="segment red" style={{ width: `${values[0]}%` }} />
        <div className="segment blue" style={{ width: `${values[1]}%` }} />
        <div className="segment green" style={{ width: `${values[2]}%` }} />

        {remaining > 0 && (
          <div
            className="segment remaining"
            style={{ width: `${remaining}%` }}
          />
        )}
      </div>
    </section>
  );
}
