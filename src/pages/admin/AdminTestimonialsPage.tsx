import React, { useEffect, useState } from "react";
import {
  TbPlus,
  TbSearch,
  TbEdit,
  TbTrash,
  TbX,
  TbStarFilled,
  TbEye,
  TbEyeOff,
} from "react-icons/tb";
import {
  deleteTestimonial,
  fetchPortfolios,
  fetchTestimonials,
  saveTestimonial,
} from "../../services/cmsService";
import type { PortfolioItem, TestimonialItem } from "../../types/cms";

const emptyForm = {
  name: "",
  workingtitle: "",
  description: "",
  rating: 5,
  portfolioId: "",
  rank: 1,
  isPublished: true,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const [tData, pData] = await Promise.all([
      fetchTestimonials(false),
      fetchPortfolios(),
    ]);
    setItems(tData);
    setPortfolios(pData);
    setLoading(false);
  };

  useEffect(() => {
    Promise.all([fetchTestimonials(false), fetchPortfolios()]).then(([tData, pData]) => {
      setItems(tData);
      setPortfolios(pData);
      setLoading(false);
    });
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, rank: items.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item: TestimonialItem) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      workingtitle: item.workingtitle,
      description: item.description,
      rating: item.rating ?? 5,
      portfolioId: item.portfolioId || "",
      rank: item.rank ?? 1,
      isPublished: item.isPublished !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) return;
    setSaving(true);
    try {
      await saveTestimonial({
        id: editingId || undefined,
        name: form.name.trim(),
        workingtitle: form.workingtitle.trim(),
        description: form.description.trim(),
        rating: Number(form.rating) || 5,
        portfolioId: form.portfolioId,
        rank: Number(form.rank) || 1,
        isPublished: form.isPublished,
        tags: [`rating-${Number(form.rating) || 5}`],
      });
      await load();
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item: TestimonialItem) => {
    await saveTestimonial({
      ...item,
      isPublished: !(item.isPublished !== false),
    });
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this client testimonial?")) return;
    await deleteTestimonial(id);
    await load();
  };

  const filtered = items.filter((item) => {
    const q = search.toLowerCase();
    return (
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.workingtitle.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-orion-orange">
            SOCIAL PROOF
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-900 mt-1">
            Client Testimonials &amp; Reviews
          </h2>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <TbPlus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-4">
        <div className="relative">
          <TbSearch className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search testimonials by client name, role, or quote..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-sm text-zinc-500">Loading testimonials...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center text-sm text-zinc-500">
          No testimonials found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const linkedProject = portfolios.find((p) => p.id === item.portfolioId);
            const published = item.isPublished !== false;
            return (
              <div
                key={item.id}
                className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-orion-orange">
                      {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                        <TbStarFilled key={idx} className="w-4 h-4" />
                      ))}
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        published
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      {published ? "Published" : "Hidden"}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-700 leading-relaxed italic">
                    &ldquo;{item.description}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                    <p className="text-xs text-zinc-500">{item.workingtitle}</p>
                    {linkedProject && (
                      <p className="text-[11px] text-orion-orange font-semibold mt-1">
                        Project: {linkedProject.title}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleTogglePublish(item)}
                      className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 transition-colors cursor-pointer"
                      title={published ? "Hide from website" : "Publish to website"}
                    >
                      {published ? <TbEye className="w-4 h-4" /> : <TbEyeOff className="w-4 h-4" />}
                    </button>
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
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-5">
              <h3 className="text-lg font-extrabold text-zinc-900">
                {editingId ? "Edit Testimonial" : "Add Testimonial"}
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
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. S. Srinivasa Rao"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Client Title / Location *
                </label>
                <input
                  type="text"
                  required
                  value={form.workingtitle}
                  onChange={(e) => setForm({ ...form, workingtitle: e.target.value })}
                  placeholder="e.g. Homeowner • Bhimavaram"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Review / Quote *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Client feedback on the event production or interior execution..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Rating (1-5)
                  </label>
                  <select
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:border-orion-orange outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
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

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Linked Portfolio Project (Optional)
                </label>
                <select
                  value={form.portfolioId}
                  onChange={(e) => setForm({ ...form, portfolioId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:border-orion-orange outline-none"
                >
                  <option value="">None</option>
                  {portfolios.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  className="w-4 h-4 accent-amber-500"
                />
                <span className="text-xs font-semibold text-zinc-700">
                  Publish this testimonial on the public website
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
                  {saving ? "Saving..." : editingId ? "Update Testimonial" : "Create Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
