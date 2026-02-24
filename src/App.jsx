
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  // Estado persistente con localStorage
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  // Función para añadir tarea
  const addTask = (text) => {
    setTasks([...tasks, { 
      id: Date.now(),
      text,
      status: "pending", // pendiente | enproceso | completado
    },
  ]);
  };

  const moveTask = (id, newStatus) => {
  setTasks(
    tasks.map(task =>
      task.id === id ? { ...task, status: newStatus } : task
    )
  );
};

  // Función para marcar como completada
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Función para eliminar tarea
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

return (
  <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10">
  <div className="max-w-6xl mx-auto px-4">

    <h1 className="text-3xl font-bold text-center mb-8 dark:text-white">
      Task Manager
    </h1>

    <TaskForm addTask={addTask} />

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      <TaskList
        title="Pending"
        tasks={tasks.filter(t => t.status === "pending")}
        moveTask={moveTask}
        next="inprogress"
        deleteTask={deleteTask}
      />

      <TaskList
        title="In Progress"
        tasks={tasks.filter(t => t.status === "inprogress")}
        moveTask={moveTask}
        next="completed"
        deleteTask={deleteTask}
      />

      <TaskList
        title="Completed"
        tasks={tasks.filter(t => t.status === "completed")}
        moveTask={moveTask}
        deleteTask={deleteTask}
      />
    </div>

  </div>
</div>

);

}

export default App;


