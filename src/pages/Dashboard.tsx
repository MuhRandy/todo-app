import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useTasks } from "../hooks/useTasks";
import { useCategories } from "../hooks/useCategories";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import CategoryModal from "../components/CategoryModal";
import { IconPlus, IconLogout, IconCategory } from "@tabler/icons-react";

type FilterType = "all" | "pending" | "completed" | "overdue";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const {
    tasks,
    loading: tasksLoading,
    addTask,
    toggleComplete,
    deleteTask,
  } = useTasks(user?.id);
  const { categories, addCategory } = useCategories(user?.id);
  const [filter, setFilter] = useState<FilterType>("all");
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return task.status === "pending";
    if (filter === "completed") return task.status === "completed";
    if (filter === "overdue") {
      return (
        task.status === "pending" &&
        task.deadline &&
        new Date(task.deadline) < new Date()
      );
    }
    return true;
  });

  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    completed: tasks.filter((t) => t.status === "completed").length,
    overdue: tasks.filter(
      (t) =>
        t.status === "pending" &&
        t.deadline &&
        new Date(t.deadline) < new Date(),
    ).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">📋 TaskFlow</h1>
            <p className="text-gray-500 text-sm">
              Kelola tugas dengan kategori & prioritas
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCategoryModalOpen(true)}
              className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-xl text-sm hover:bg-gray-50 transition"
            >
              <IconCategory size={18} /> Kategori
            </button>
            <div className="bg-white rounded-full px-4 py-2 shadow-sm text-sm flex items-center gap-2">
              <span className="text-blue-500">👤</span>
              <span className="font-medium">{user?.email?.split("@")[0]}</span>
            </div>
            <button
              onClick={() => signOut()}
              className="text-red-500 hover:text-red-600 transition"
              title="Logout"
            >
              <IconLogout size={20} />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-white rounded-xl p-3 shadow-sm border">
            <div className="text-gray-500 text-xs">Total Tugas</div>
            <div className="text-xl font-bold">{stats.total}</div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border">
            <div className="text-gray-500 text-xs">Belum Selesai</div>
            <div className="text-xl font-bold text-orange-600">
              {stats.pending}
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border">
            <div className="text-gray-500 text-xs">Selesai</div>
            <div className="text-xl font-bold text-green-600">
              {stats.completed}
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border">
            <div className="text-gray-500 text-xs">Terlewat</div>
            <div className="text-xl font-bold text-red-600">
              {stats.overdue}
            </div>
          </div>
        </div>

        {/* Form */}
        <TaskForm categories={categories} onAdd={addTask} />

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 mt-6">
          {[
            { value: "all", label: "Semua" },
            { value: "pending", label: "Belum Selesai" },
            { value: "completed", label: "Selesai" },
            { value: "overdue", label: "Terlewat" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value as FilterType)}
              className={`px-4 py-1.5 rounded-full text-sm transition ${
                filter === tab.value
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Task List */}
        {tasksLoading ? (
          <div className="text-center text-gray-400 py-8">
            ⏳ Memuat tugas...
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            📭 Belum ada tugas. Buat tugas baru!
          </div>
        ) : (
          <div className="space-y-2">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleComplete}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </div>

      {/* Category Modal */}
      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onAdd={addCategory}
      />
    </div>
  );
}
