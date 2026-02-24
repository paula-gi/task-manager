import { useState } from "react";

function TaskList({ title, tasks, moveTask, next, deleteTask }) {
  const [taskToDelete, setTaskToDelete] = useState(null);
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
              className={`flex items-center justify-between p-3 rounded-lg border
              ${task.status === "pending" ? "bg-red-200 border-red-400" : ""}
              ${task.status === "inprogress" ? "bg-yellow-200 border-yellow-400" : ""}
              ${task.status === "completed" ? "bg-green-200 border-green-400" : ""}
            `}
            >
              <span
                  onClick={() => setTaskToDelete(task.id)}
                className={`flex-1 cursor-pointer ${
                  task.status === "completed"
                    ? "line-through text-green-700"
                    : "text-gray-900 dark:text-white"
                }`}
              >
                {task.text}
              </span>

              <div className="flex space-x-2">
                {next && (
                  <button
                    onClick={() => moveTask(task.id, next)}
                    className="px-2 py-1 bg-gray-300 dark:bg-gray-700 text-black dark:text-white rounded hover:bg-gray-400 transition"

                  >
                    →
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {taskToDelete && (
  <div className="fixed inset-0 flex items-center justify-center bg-transparent">
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg w-80">
      <p className="mb-4 text-gray-800 dark:text-white">
        Are you sure you want to delete this task?
      </p>

      <div className="flex justify-end space-x-3">
        <button
          onClick={() => setTaskToDelete(null)}
          className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            deleteTask(taskToDelete);
            setTaskToDelete(null);
          }}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default TaskList;

