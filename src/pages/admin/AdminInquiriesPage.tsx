import React, { useEffect, useState } from "react";
import {
  TbSearch,
  TbTrash,
  TbRefresh,
  TbPlus,
  TbX,
  TbEye,
  TbBrandWhatsapp,
} from "react-icons/tb";
import {
  createInquiry,
  deleteInquiry,
  fetchInquiries,
  updateInquiryStatus,
} from "../../services/cmsService";
import type { InquiryItem, InquiryStatus } from "../../types/cms";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [newLead, setNewLead] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Bespoke Weddings",
    message: "",
  });

  const load = async () => {
    setLoading(true);
    const data = await fetchInquiries();
    setInquiries(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchInquiries().then((data) => {
      setInquiries(data);
      setLoading(false);
    });
  }, []);

  const handleStatusChange = async (id: string, newStatus: InquiryStatus) => {
    await updateInquiryStatus(id, newStatus);
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    if (selectedInquiry?.id === id) {
      setSelectedInquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this inquiry record?")) return;
    await deleteInquiry(id);
    setInquiries((prev) => prev.filter((item) => item.id !== id));
    if (selectedInquiry?.id === id) setSelectedInquiry(null);
  };

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.name || !newLead.email) return;
    const created = await createInquiry(newLead);
    setInquiries((prev) => [created, ...prev]);
    setNewLead({
      name: "",
      email: "",
      phone: "",
      service: "Bespoke Weddings",
      message: "",
    });
    setIsCreateOpen(false);
  };

  const filtered = inquiries.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery) ||
      item.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const matchesService = serviceFilter === "All" || item.service === serviceFilter;
    return matchesSearch && matchesStatus && matchesService;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-orion-orange">
            LEAD PIPELINE
          </span>
          <h2 className="text-2xl font-extrabold text-zinc-900 mt-1">
            Client Inquiries
          </h2>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={load}
            className="p-2.5 rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 cursor-pointer"
            title="Refresh"
          >
            <TbRefresh className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 cursor-pointer"
          >
            <TbPlus className="w-4 h-4" /> Log Lead
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <TbSearch className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, phone, or message..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:border-orion-orange outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:border-orion-orange outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Completed">Completed</option>
        </select>
        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:border-orion-orange outline-none"
        >
          <option value="All">All Services</option>
          <option value="Bespoke Weddings">Bespoke Weddings</option>
          <option value="Corporate Events">Corporate Events</option>
          <option value="Residential Interiors">Residential Interiors</option>
          <option value="Commercial Interiors">Commercial Interiors</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-zinc-500">Loading inquiries...</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-zinc-500">No inquiries found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50 text-[11px] uppercase tracking-wider font-bold text-zinc-500">
                  <th className="py-3.5 px-5">Client</th>
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">Message</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/70">
                    <td className="py-4 px-5">
                      <p className="font-bold text-zinc-900">{item.name}</p>
                      <p className="text-xs text-zinc-500">{item.email}</p>
                      <p className="text-xs text-zinc-400">{item.phone}</p>
                    </td>
                    <td className="py-4 px-5">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-700 text-xs font-semibold">
                        {item.service}
                      </span>
                    </td>
                    <td className="py-4 px-5 max-w-xs">
                      <p className="text-xs text-zinc-600 line-clamp-2">{item.message}</p>
                    </td>
                    <td className="py-4 px-5">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value as InquiryStatus)
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-zinc-200 text-xs font-bold bg-white outline-none focus:border-orion-orange"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => setSelectedInquiry(item)}
                          className="p-2 rounded-lg text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                          title="View Details"
                        >
                          <TbEye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-lg text-zinc-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          title="Delete"
                        >
                          <TbTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-orion-orange">
                  {selectedInquiry.service}
                </span>
                <h3 className="text-lg font-extrabold text-zinc-900">
                  {selectedInquiry.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700"
              >
                <TbX className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-zinc-700">
              <p>
                <strong>Email:</strong> {selectedInquiry.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedInquiry.phone || "N/A"}
              </p>
              <p>
                <strong>Submitted:</strong>{" "}
                {new Date(selectedInquiry.timestamp).toLocaleString()}
              </p>
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs leading-relaxed">
                {selectedInquiry.message}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-3">
              {selectedInquiry.phone && (
                <a
                  href={`https://wa.me/${selectedInquiry.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-emerald-700"
                >
                  <TbBrandWhatsapp className="w-4 h-4" /> WhatsApp Client
                </a>
              )}
              <button
                onClick={() => setSelectedInquiry(null)}
                className="ml-auto px-4 py-2.5 rounded-xl border border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-700 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Lead Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-4">
              <h3 className="text-lg font-extrabold text-zinc-900">Log Manual Lead</h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700"
              >
                <TbX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateLead} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Client Name *"
                value={newLead.name}
                onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm outline-none focus:border-orion-orange"
              />
              <input
                type="email"
                required
                placeholder="Client Email *"
                value={newLead.email}
                onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm outline-none focus:border-orion-orange"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={newLead.phone}
                onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm outline-none focus:border-orion-orange"
              />
              <select
                value={newLead.service}
                onChange={(e) => setNewLead({ ...newLead, service: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white outline-none focus:border-orion-orange"
              >
                <option value="Bespoke Weddings">Bespoke Weddings</option>
                <option value="Corporate Events">Corporate Events</option>
                <option value="Residential Interiors">Residential Interiors</option>
                <option value="Commercial Interiors">Commercial Interiors</option>
              </select>
              <textarea
                rows={3}
                placeholder="Inquiry details..."
                value={newLead.message}
                onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm outline-none focus:border-orion-orange"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 cursor-pointer"
                >
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
