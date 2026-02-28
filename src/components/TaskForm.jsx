import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskForm() {
  const [text, setText] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input   
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 p-2 border rounded"
        placeholder="Add task..."
      />

      <button className="bg-green-500 text-white px-4 rounded">
      Add
      </button>
    </form>
  );
}

export default TaskForm;

