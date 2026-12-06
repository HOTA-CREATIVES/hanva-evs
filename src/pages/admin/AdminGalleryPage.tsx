import React, { useEffect, useState } from "react";
import { TbPlus, TbTrash, TbEdit, TbX } from "react-icons/tb";
import {
  deleteGalleryItem,
  fetchGallery,
  saveGalleryItem,
} from "../../services/cmsService";
import ImageUploadField from "../../components/admin/ImageUploadField";
import type { GalleryItem } from "../../types/cms";

const emptyForm = {
  title: "",
  category: "Event Production",
  img: "/assets/portfolio_wedding.png",
  rank: 1,
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    setItems(await fetchGallery());
    setLoading(false);
  };

  useEffect(() => {
    fetchGallery().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, rank: items.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item: GalleryItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      img: item.img,
      rank: item.rank,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.img.trim()) return;
    await saveGalleryItem({
      id: editingId || undefined,
      title: form.title.trim(),
      category: form.category,
      img: form.img.trim(),
      rank: Number(form.rank) || 1,
    });
    await load();
    setModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this image from the gallery?")) return;
    await deleteGalleryItem(id);
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-orion-orange">
            VISUAL ARCHIVE
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-900 mt-1">
            Gallery Showcase
          </h2>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 cursor-pointer"
        >
          <TbPlus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-sm text-zinc-500">Loading gallery...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs"
            >
              <img src={item.img} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orion-orange">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-zinc-900 truncate">{item.title}</h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => openEdit(item)}
                    className="p-2 rounded-lg text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                    title="Edit"
                  >
                    <TbEdit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg text-zinc-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    title="Delete"
                  >
                    <TbTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-4">
              <h3 className="text-lg font-extrabold text-zinc-900">
                {editingId ? "Edit Gallery Photo" : "Add Gallery Photo"}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700"
              >
                <TbX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Photo Title *"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm outline-none focus:border-orion-orange"
              />
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white outline-none focus:border-orion-orange"
              >
                <option value="Event Production">Event Production</option>
                <option value="Interior Architecture">Interior Architecture</option>
              </select>
              <ImageUploadField
                label="Gallery Image *"
                folder="gallery"
                value={form.img}
                onChange={(url) => setForm({ ...form, img: url })}
              />
              <input
                type="number"
                min={1}
                placeholder="Rank"
                value={form.rank}
                onChange={(e) => setForm({ ...form, rank: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm outline-none focus:border-orion-orange"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 cursor-pointer"
                >
                  Save Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
