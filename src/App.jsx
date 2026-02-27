import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useTasks } from "./context/TaskContext";

function App() {
  const { tasks } = useTasks();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10">
      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-3xl font-bold text-center mb-8 dark:text-white">
          Task Manager
        </h1>

        <TaskForm />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <TaskList
            title="Pending"
            tasks={tasks.filter(t => t.status === "pending")}
            next="inprogress"
          />

          <TaskList
            title="In Progress"
            tasks={tasks.filter(t => t.status === "inprogress")}
            next="completed"
          />

          <TaskList
            title="Completed"
            tasks={tasks.filter(t => t.status === "completed")}
          />
        </div>

      </div>
    </div>
  );
}

export default App;


