import React, { useEffect, useState } from "react";
import {
  TbPlus,
  TbSearch,
  TbEdit,
  TbTrash,
  TbX,
  TbStar,
  TbMapPin,
} from "react-icons/tb";
import {
  deletePortfolio,
  fetchPortfolios,
  savePortfolio,
} from "../../services/cmsService";
import ImageUploadField from "../../components/admin/ImageUploadField";
import type { PortfolioItem } from "../../types/cms";

const CATEGORIES = [
  "Bespoke Weddings",
  "Corporate Events",
  "Stage Production",
  "Residential Interiors",
  "Commercial Interiors",
];

const PRESET_IMAGES = [
  { label: "Wedding Mandap & Stage", url: "/assets/portfolio_wedding.png" },
  { label: "Corporate LED Stage", url: "/assets/portfolio_corporate.png" },
  { label: "Interior Living Space", url: "/assets/portfolio_interior_living.png" },
  { label: "Telugu Wedding Reception", url: "/assets/hero_telugu_wedding.png" },
  { label: "Andhra Residential Interior", url: "/assets/hero_andhra_interior.png" },
  { label: "Commercial Terrace", url: "/assets/hero_bg.png" },
];

const emptyForm = {
  title: "",
  category: "Bespoke Weddings",
  description: "",
  img: "/assets/portfolio_wedding.png",
  tagsInput: "",
  location: "",
  rank: 1,
  featured: true,
};

export default function AdminPortfoliosPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await fetchPortfolios();
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPortfolios().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, rank: items.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item: PortfolioItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      description: item.description,
      img: item.img,
      tagsInput: (item.tags || []).join(", "),
      location: item.location || "",
      rank: item.rank ?? 1,
      featured: Boolean(item.featured),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const tags = form.tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      await savePortfolio({
        id: editingId || undefined,
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
        img: form.img.trim() || "/assets/portfolio_interior_living.png",
        tags: tags.length > 0 ? tags : [form.category],
        location: form.location.trim(),
        rank: Number(form.rank) || 1,
        featured: form.featured,
      });
      await load();
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this portfolio project permanently?")) return;
    await deletePortfolio(id);
    await load();
  };

  const filtered = items.filter((item) => {
    const matchesCat = categoryFilter === "All" || item.category === categoryFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (item.location || "").toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-orion-orange">
            PORTFOLIO CMS
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-900 mt-1">
            Portfolio Projects
          </h2>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <TbPlus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <TbSearch className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, description, or location..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:border-orion-orange outline-none"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-12 text-sm text-zinc-500">Loading projects...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center text-sm text-zinc-500">
          No portfolio projects match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <div className="relative h-48 bg-zinc-100">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-zinc-950/80 text-white text-[10px] font-bold uppercase tracking-wider">
                    #{item.rank}
                  </span>
                  {item.featured && (
                    <span className="px-2.5 py-1 rounded-full bg-orion-orange text-zinc-950 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                      <TbStar className="w-3 h-3" /> Featured
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-orion-orange">
                  {item.category}
                </span>
                <h3 className="text-base font-bold text-zinc-900 mt-1">{item.title}</h3>
                {item.location && (
                  <p className="text-xs text-zinc-500 mt-1 inline-flex items-center gap-1">
                    <TbMapPin className="w-3.5 h-3.5" /> {item.location}
                  </p>
                )}
                <p className="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed flex-1">
                  {item.description}
                </p>

                <div className="mt-4 pt-4 border-t border-zinc-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {(item.tags || []).slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 text-[10px] font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(item)}
                      className="p-2 rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <TbEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-lg text-zinc-500 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <TbTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-5">
              <h3 className="text-lg font-extrabold text-zinc-900">
                {editingId ? "Edit Portfolio Project" : "Add Portfolio Project"}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700"
              >
                <TbX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Grand Telugu Wedding Mandap"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:border-orion-orange outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Bhimavaram, AP"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the architectural or event production highlights..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                />
              </div>

              <ImageUploadField
                label="Project Image"
                folder="portfolios"
                value={form.img}
                onChange={(url) => setForm({ ...form, img: url })}
                presets={PRESET_IMAGES}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={form.tagsInput}
                    onChange={(e) => setForm({ ...form, tagsInput: e.target.value })}
                    placeholder="Stage Decor, Lighting"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Display Rank
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.rank}
                    onChange={(e) => setForm({ ...form, rank: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 accent-amber-500"
                />
                <span className="text-xs font-semibold text-zinc-700">
                  Feature this project on the Homepage
                </span>
              </label>

              <div className="pt-4 border-t border-zinc-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 disabled:opacity-60 cursor-pointer"
                >
                  {saving ? "Saving..." : editingId ? "Update Project" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
