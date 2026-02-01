import { useEffect, useRef, useState } from "react";
import "./timer.css";

const STORAGE_KEY = "countdown_timer_state";

export default function CountdownTimer() {
  const [inputSeconds, setInputSeconds] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10000);
  const [status, setStatus] = useState("Idle");

  const intervalRef = useRef(null);
  const endTimeRef = useRef(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.status === "Running") {
      const remaining =
        saved.endTime - Date.now();

      if (remaining > 0) {
        setTimeLeft(remaining);
        setStatus("Running");
        endTimeRef.current = saved.endTime;
      } else {
        setStatus("Completed");
        setTimeLeft(0);
      }
    }
  }, []);

  // ⏱ Timer effect
  useEffect(() => {
    if (status !== "Running") return;

    intervalRef.current = setInterval(() => {
      const remaining = Math.max(
        0,
        endTimeRef.current - Date.now()
      );
      setTimeLeft(remaining);

      if (remaining === 0) {
        clearInterval(intervalRef.current);
        setStatus("Completed");
        localStorage.removeItem(STORAGE_KEY);
      }
    }, 10);

    return () => clearInterval(intervalRef.current);
  }, [status]);

  const startTimer = () => {
    const ms = inputSeconds * 1000;
    setTimeLeft(ms);
    endTimeRef.current = Date.now() + ms;
    setStatus("Running");

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        status: "Running",
        endTime: endTimeRef.current
      })
    );
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setStatus("Paused");
    setTimeLeft(endTimeRef.current - Date.now());
    localStorage.removeItem(STORAGE_KEY);
  };

  const resumeTimer = () => {
    endTimeRef.current = Date.now() + timeLeft;
    setStatus("Running");

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        status: "Running",
        endTime: endTimeRef.current
      })
    );
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setStatus("Idle");
    setTimeLeft(inputSeconds * 1000);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <section className="timer">
      <h2>Countdown Timer</h2>

      <input
        type="number"
        min="1"
        disabled={status === "Running"}
        value={inputSeconds}
        onChange={e =>
          setInputSeconds(Math.max(1, Number(e.target.value)))
        }
      />

      <p className="time">
        {(timeLeft / 1000).toFixed(2)}s
      </p>

      <p className="status">Status: {status}</p>

      <div className="timer-buttons">
        {status === "Idle" && (
          <button onClick={startTimer}>Start</button>
        )}

        {status === "Running" && (
          <button onClick={pauseTimer}>Pause</button>
        )}

        {status === "Paused" && (
          <button onClick={resumeTimer}>Resume</button>
        )}

        {(status === "Paused" || status === "Completed") && (
          <button onClick={resetTimer}>Reset</button>
        )}
      </div>

      {status === "Completed" && (
        <p className="done">Time’s up!</p>
      )}
    </section>
  );
}
