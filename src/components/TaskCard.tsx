import { type Task } from "../types";
import {
  IconCheck,
  IconTrash,
  IconFlag,
  IconFlagFilled,
} from "@tabler/icons-react";

interface TaskCardProps {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  high: { bg: "bg-red-50", border: "border-l-red-500", icon: "text-red-500" },
  medium: {
    bg: "bg-yellow-50",
    border: "border-l-yellow-500",
    icon: "text-yellow-500",
  },
  low: {
    bg: "bg-green-50",
    border: "border-l-green-500",
    icon: "text-green-500",
  },
};

const priorityLabels = {
  high: "Tinggi",
  medium: "Sedang",
  low: "Rendah",
};

export default function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const isCompleted = task.status === "completed";
  const colors = priorityColors[task.priority];

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isOverdue =
    !isCompleted && task.deadline && new Date(task.deadline) < new Date();

  return (
    <div
      className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 ${colors.bg} ${colors.border} border-l-4 transition-all hover:shadow-md`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
            isCompleted
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 hover:border-green-500"
          }`}
        >
          {isCompleted && <IconCheck size={12} />}
        </button>

        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              className={`font-medium ${isCompleted ? "line-through text-gray-400" : "text-gray-800"}`}
            >
              {task.title}
            </h3>
            <div className="flex items-center gap-1 text-xs">
              <IconFlagFilled size={12} className={colors.icon} />
              <span className="text-gray-500">
                {priorityLabels[task.priority]}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
            {task.category && (
              <span className="flex items-center gap-1">
                <span>{task.category.icon}</span>
                <span>{task.category.name}</span>
              </span>
            )}
            {task.deadline && (
              <span
                className={`flex items-center gap-1 ${isOverdue ? "text-red-500 font-medium" : ""}`}
              >
                📅 Deadline: {formatDate(task.deadline)}
              </span>
            )}
            {task.scheduled_date && (
              <span className="flex items-center gap-1">
                📌 Rencana: {formatDate(task.scheduled_date)}
              </span>
            )}
            {task.recurrence !== "none" && (
              <span className="flex items-center gap-1 text-blue-500">
                🔄{" "}
                {task.recurrence === "daily"
                  ? "Harian"
                  : task.recurrence === "weekly"
                    ? "Mingguan"
                    : "Bulanan"}
              </span>
            )}
            {isOverdue && (
              <span className="text-red-500 font-medium">⚠️ Terlewat</span>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="text-gray-300 hover:text-red-500 transition"
        >
          <IconTrash size={18} />
        </button>
      </div>
    </div>
  );
}
