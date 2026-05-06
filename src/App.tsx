import "./App.css";
import { useLocalStorageState } from "./hooks/useLocalStorage";
import Form from "./components/Form";
import TaskCard from "./components/TaskCard";
import TasksView from "./components/TasksView";

type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
};

type TaskInput = {
  title: string;
  description: string;
};

function App() {
  // novo hook
  const [tasks, setTasks] = useLocalStorageState<Task[]>("tasks", () => []);

  function addTask(input: TaskInput) {
    const id = crypto.randomUUID();
    const newTask: Task = {
      id,
      title: input.title,
      description: input.description,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  return (
    <div className="p-6 space-y-6">
      <Form onAddTask={addTask} />

      {tasks.length === 0 && (
        <div className="max-w-4xl p-6 mx-auto bg-white rounded-md shadow-md dark:bg-gray-800 text-center">
          <p className="text-gray-700 dark:text-gray-200">
            No tasks yet — add one
          </p>
        </div>
      )}

      <TasksView>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            id={task.id}
            title={task.title}
            description={task.description}
            completed={task.completed}
            onToggle={toggleTask}
            onRemove={removeTask}
          />
        ))}
      </TasksView>
    </div>
  );
}

export default App;
