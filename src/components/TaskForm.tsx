import { useState } from "react";
import { type Priority, type Recurrence, type Category } from "../types";
import { IconPlus, IconX } from "@tabler/icons-react";

interface TaskFormProps {
  categories: Category[];
  onAdd: (
    title: string,
    priority: Priority,
    categoryId: string | null,
    deadline: string | null,
    scheduledDate: string | null,
    recurrence: Recurrence,
  ) => Promise<void>;
}

export default function TaskForm({ categories, onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [categoryId, setCategoryId] = useState<string>("");
  const [deadline, setDeadline] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [recurrence, setRecurrence] = useState<Recurrence>("none");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      await onAdd(
        title.trim(),
        priority,
        categoryId || null,
        deadline || null,
        scheduledDate || null,
        recurrence,
      );
      setTitle("");
      setDeadline("");
      setScheduledDate("");
      setPriority("medium");
      setCategoryId("");
      setRecurrence("none");
    } catch (error) {
      console.error("Error adding task:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
    >
      <h2 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <IconPlus size={18} /> Tambah Task Baru
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <input
          type="text"
          placeholder="Judul tugas"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white"
        >
          <option value="high">🔴 Prioritas Tinggi</option>
          <option value="medium">🟡 Prioritas Sedang</option>
          <option value="low">🟢 Prioritas Rendah</option>
        </select>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white"
        >
          <option value="">Tanpa Kategori</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
        <select
          value={recurrence}
          onChange={(e) => setRecurrence(e.target.value as Recurrence)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white"
        >
          <option value="none">Tidak berulang</option>
          <option value="daily">📅 Berulang setiap hari</option>
          <option value="weekly">📆 Berulang setiap minggu</option>
          <option value="monthly">🗓️ Berulang setiap bulan</option>
        </select>
        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm"
          placeholder="Deadline"
        />
        <input
          type="datetime-local"
          value={scheduledDate}
          onChange={(e) => setScheduledDate(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm"
          placeholder="Rencana pengerjaan"
        />
        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-xl transition disabled:opacity-50"
        >
          + Tambah
        </button>
      </div>
    </form>
  );
}
