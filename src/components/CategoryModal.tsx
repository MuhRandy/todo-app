import { useState } from "react";
import { IconX } from "@tabler/icons-react";

// Common icons for categories
const COMMON_ICONS = [
  "🏠",
  "💼",
  "🛒",
  "🏥",
  "📚",
  "🎮",
  "🍔",
  "🚗",
  "💪",
  "🎵",
  "📝",
  "💰",
];

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, icon: string) => Promise<void>;
}

export default function CategoryModal({
  isOpen,
  onClose,
  onAdd,
}: CategoryModalProps) {
  const [name, setName] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("📌");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await onAdd(name.trim(), selectedIcon);
      setName("");
      setSelectedIcon("📌");
      onClose();
    } catch (error) {
      console.error("Error adding category:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Tambah Kategori</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <IconX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nama kategori"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2 mb-4"
            autoFocus
          />

          <label className="block text-sm text-gray-600 mb-2">Pilih Ikon</label>
          <div className="grid grid-cols-6 gap-2 mb-6">
            {COMMON_ICONS.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => setSelectedIcon(icon)}
                className={`text-2xl p-2 rounded-lg transition ${
                  selectedIcon === icon
                    ? "bg-blue-100 ring-2 ring-blue-500"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                {icon}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-xl transition disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Simpan Kategori"}
          </button>
        </form>
      </div>
    </div>
  );
}
