import TaskItem from "./TaskItem";

function TaskList({ title, tasks, next }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
      <h2 className="font-bold mb-4 dark:text-white">{title}</h2>

      {tasks.length === 0 ? (
        <p className="text-gray-500 text-sm">No tasks here</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} next={next} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;

