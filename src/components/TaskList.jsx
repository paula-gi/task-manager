function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center justify-between bg-gray-100 p-3 rounded-lg"
        >
          <span
            onClick={() => toggleTask(task.id)}
            className={`cursor-pointer flex-1 ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {task.text}
          </span>

          <button
            onClick={() => deleteTask(task.id)}
            className="ml-3 text-red-500 hover:text-red-700"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;

