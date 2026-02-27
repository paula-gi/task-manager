import { useTasks } from "../context/TaskContext";
import { useState } from "react";

function TaskItem({ task, next }) {
  const { moveTask, deleteTask } = useTasks();
  const [showModal, setShowModal] = useState(false);

  const bgColor =
    task.status === "pending"
      ? "bg-red-200"
      : task.status === "inprogress"
      ? "bg-yellow-200"
      : "bg-green-200";

  return (
    <>
      <li className={`flex justify-between p-3 rounded-lg ${bgColor}`}>
        <span className="flex-1">{task.text}</span>

        <div className="flex gap-2">
          {next && (
            <button
              onClick={() => moveTask(task.id, next)}
              className="px-2 py-1 bg-blue-500 text-white rounded"
            >
              →
            </button>
          )}

          <button
            onClick={() => setShowModal(true)}
            className="px-2 py-1 bg-red-500 text-white rounded"
          >
            ✕
          </button>
        </div>
      </li>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white p-5 rounded-xl">
            <p>Delete this task?</p>

            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>

              <button
                onClick={() => {
                  deleteTask(task.id);
                  setShowModal(false);
                }}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TaskItem;
