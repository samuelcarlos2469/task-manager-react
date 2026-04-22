import "./App.css";
import { useEffect, useState } from "react";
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
  // ler localstorage, renderizar tarefas inicialmente
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  //salvar no localstorage padrao
  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  function addTask(input: TaskInput) {
    const cryptoObj = (
      globalThis as unknown as { crypto?: { randomUUID?: () => string } }
    ).crypto;
    const id =
      cryptoObj && typeof cryptoObj.randomUUID === "function"
        ? cryptoObj.randomUUID()
        : Date.now().toString();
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

      <TasksView className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
