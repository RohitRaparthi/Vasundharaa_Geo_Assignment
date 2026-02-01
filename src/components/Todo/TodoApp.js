import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import FilterControls from "./TodoFilters";
import "./todo.css";

export default function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim()) return;

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        text,
        completed: false,
        priority
      }
    ]);
    setText("");
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <section>
      <h2>Todo App</h2>

      <div className="todo-input-row">
        <input
          placeholder="Add task"
          value={text}
          onChange={e => setText(e.target.value)}
        />

        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={addTask}>Add</button>
      </div>

      <FilterControls filter={filter} setFilter={setFilter} />

      {filteredTasks.map(task => (
        <TodoItem key={task.id} task={task} setTasks={setTasks} />
      ))}
    </section>
  );
}
