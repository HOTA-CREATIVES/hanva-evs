import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  TbBriefcase,
  TbMessageCircle,
  TbMail,
  TbPhoto,
  TbPlus,
  TbArrowUpRight,
  TbDatabase,
} from "react-icons/tb";
import {
  fetchGallery,
  fetchInquiries,
  fetchPortfolios,
  fetchTestimonials,
  seedFirestoreDefaults,
} from "../../services/cmsService";
import { isFirebaseConfigured } from "../../lib/firebase";
import type { InquiryItem, PortfolioItem, TestimonialItem } from "../../types/cms";

export default function AdminDashboardPage() {
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [galleryCount, setGalleryCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState("");

  const loadAll = async () => {
    setLoading(true);
    const [p, t, i, g] = await Promise.all([
      fetchPortfolios(),
      fetchTestimonials(),
      fetchInquiries(),
      fetchGallery(),
    ]);
    setPortfolios(p);
    setTestimonials(t);
    setInquiries(i);
    setGalleryCount(g.length);
    setLoading(false);
  };

  useEffect(() => {
    Promise.all([
      fetchPortfolios(),
      fetchTestimonials(),
      fetchInquiries(),
      fetchGallery(),
    ]).then(([p, t, i, g]) => {
      setPortfolios(p);
      setTestimonials(t);
      setInquiries(i);
      setGalleryCount(g.length);
      setLoading(false);
    });
  }, []);

  const handleSeedFirestore = async () => {
    setSeeding(true);
    setSeedMessage("");
    try {
      await seedFirestoreDefaults();
      await loadAll();
      setSeedMessage("Firestore seeded with default portfolios, testimonials, gallery, and settings.");
    } catch (err: unknown) {
      setSeedMessage(
        err instanceof Error ? err.message : "Failed to seed Firestore."
      );
    } finally {
      setSeeding(false);
    }
  };

  const newInquiries = inquiries.filter((i) => i.status === "New").length;
  const publishedTestimonials = testimonials.filter((t) => t.isPublished !== false).length;

  const cards = [
    {
      label: "Portfolio Projects",
      value: portfolios.length,
      sub: `${portfolios.filter((p) => p.featured).length} featured on homepage`,
      to: "/admin/portfolios",
      icon: TbBriefcase,
      color: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      label: "Client Testimonials",
      value: testimonials.length,
      sub: `${publishedTestimonials} published live`,
      to: "/admin/testimonials",
      icon: TbMessageCircle,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      label: "Client Inquiries",
      value: inquiries.length,
      sub: `${newInquiries} awaiting response`,
      to: "/admin/inquiries",
      icon: TbMail,
      color: "bg-sky-50 text-sky-700 border-sky-200",
    },
    {
      label: "Gallery Assets",
      value: galleryCount,
      sub: "Showcase photography",
      to: "/admin/gallery",
      icon: TbPhoto,
      color: "bg-purple-50 text-purple-700 border-purple-200",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-orion-orange">
            OVERVIEW
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mt-1">
            Studio Command Center
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
              isFirebaseConfigured
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-amber-50 text-amber-700 border-amber-200"
            }`}
          >
            <TbDatabase className="w-3.5 h-3.5" />
            {isFirebaseConfigured ? "Firestore Connected" : "Local Mode"}
          </span>
          {isFirebaseConfigured && (
            <button
              onClick={handleSeedFirestore}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-800 text-xs font-bold uppercase tracking-wider hover:border-orion-orange transition-colors cursor-pointer disabled:opacity-60"
            >
              {seeding ? "Seeding..." : "Seed Firestore Defaults"}
            </button>
          )}
          <Link
            to="/admin/portfolios"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
          >
            <TbPlus className="w-4 h-4" /> Add Project
          </Link>
        </div>
      </div>

      {seedMessage && (
        <div className="p-3.5 rounded-xl bg-zinc-900 text-white text-xs font-medium">
          {seedMessage}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="bg-white border border-zinc-200 rounded-2xl p-6 hover:border-orion-orange hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl border ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <TbArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-orion-orange transition-colors" />
              </div>
              <p className="text-3xl font-extrabold text-zinc-900">
                {loading ? "—" : card.value}
              </p>
              <p className="text-sm font-bold text-zinc-800 mt-1">{card.label}</p>
              <p className="text-xs text-zinc-500 mt-1">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-zinc-900">Recent Inquiries</h3>
            <Link
              to="/admin/inquiries"
              className="text-xs font-bold uppercase tracking-wider text-orion-orange hover:underline"
            >
              Manage All
            </Link>
          </div>
          {inquiries.length === 0 ? (
            <p className="text-sm text-zinc-500 py-6 text-center">No inquiries yet.</p>
          ) : (
            <div className="divide-y divide-zinc-100">
              {inquiries.slice(0, 5).map((inq) => (
                <div key={inq.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-zinc-900 truncate">{inq.name}</p>
                    <p className="text-xs text-zinc-500 truncate">
                      {inq.service} • {inq.email}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      inq.status === "New"
                        ? "bg-amber-100 text-amber-800"
                        : inq.status === "Contacted"
                        ? "bg-sky-100 text-sky-800"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-zinc-950 text-white rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-orion-orange">
              QUICK ACTIONS
            </span>
            <h3 className="text-lg font-extrabold mt-2">Keep Your Showcase Fresh</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Updates made to Portfolios, Testimonials, Gallery, and Site Settings automatically sync to your public homepage and subpages.
            </p>
          </div>

          <div className="space-y-2.5 mt-6">
            <Link
              to="/admin/portfolios"
              className="block w-full text-center py-2.5 rounded-xl bg-orion-orange text-zinc-950 font-bold text-xs uppercase tracking-wider hover:brightness-105 transition"
            >
              Manage Portfolios
            </Link>
            <Link
              to="/admin/testimonials"
              className="block w-full text-center py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition"
            >
              Manage Testimonials
            </Link>
            <Link
              to="/admin/settings"
              className="block w-full text-center py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition"
            >
              Edit Site Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
