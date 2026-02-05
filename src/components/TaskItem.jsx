export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li style={{ marginBottom: 8 }}>
      <span
        onClick={() => toggleTask(task.id)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {task.text}
      </span>
      <button onClick={() => deleteTask(task.id)} style={{ marginLeft: 8 }}>
        Delete
      </button>
    </li>
  );
}
