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
      status: "pendiente", // pendiente | enproceso | completado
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
  <div className="min-h-screen bg-gray-100 py-10">
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-3xl font-bold text-center mt-8">
  Task Manager
</h1>


      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />
    </div>
  </div>
);

}

export default App;


