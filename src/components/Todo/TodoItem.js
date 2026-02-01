export default function TodoItem({ task, setTasks }) {
  const toggleComplete = () => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = () => {
    setTasks(prev => prev.filter(t => t.id !== task.id));
  };

  return (
    <div className={`todo ${task.completed ? "done" : ""}`}>
      <span>{task.text} ({task.priority})</span>

      <div className="todo-actions">
        <button onClick={toggleComplete}>✓</button>
        <button onClick={deleteTodo}>✕</button>
      </div>
    </div>
  );
}
