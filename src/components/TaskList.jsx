function TaskList({ title, tasks, moveTask, next }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow transition">
      <h2 className="font-bold mb-4 dark:text-white">{title}</h2>

      {tasks.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          No tasks here
        </p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
            >
              <span
                className={`flex-1 cursor-pointer ${
                  task.completed ? "line-through text-gray-400" : "text-gray-900 dark:text-white"
                }`}
              >
                {task.text}
              </span>

              <div className="flex space-x-2">
                {next && (
                  <button
                    onClick={() => moveTask(task.id, next)}
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                  >
                    →
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;

