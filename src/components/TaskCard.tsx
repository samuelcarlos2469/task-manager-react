type TaskCardProps = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  onToggle?: (id: string) => void;
  onRemove?: (id: string) => void;
};

export default function TaskCard({
  id,
  title,
  description,
  completed,
  onToggle,
  onRemove,
}: TaskCardProps) {
  return (
    <div className="max-w-xs overflow-hidden bg-white rounded-lg shadow-lg dark:bg-gray-800">
      <div className="px-4 py-2">
        <h2
          className={`text-xl font-bold uppercase dark:text-white ${
            completed ? "line-through opacity-60" : "text-gray-800"
          }`}
        >
          {title}
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          {description}
        </p>
      </div>

      <div className="flex items-center justify-between px-4 py-2 bg-gray-900">
        <button
          onClick={() => onToggle?.(id)}
          className="px-2 py-1 text-xs font-semibold text-gray-900 uppercase transition-colors duration-300 transform bg-white rounded hover:bg-gray-200 focus:bg-gray-400 focus:outline-none"
        >
          {completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onRemove?.(id)}
          className="px-2 py-1 text-xs font-semibold text-white uppercase transition-colors duration-300 transform bg-red-600 rounded hover:bg-red-500 focus:outline-none"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
