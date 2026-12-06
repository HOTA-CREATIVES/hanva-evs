import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TbArrowUpRight, TbMapPin } from "react-icons/tb";
import { fetchPortfolios } from "../services/cmsService";
import type { PortfolioItem } from "../types/cms";

export default function FeaturedPortfolioSection() {
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [filter, setFilter] = useState<"All" | "Events" | "Interiors">("All");

  useEffect(() => {
    fetchPortfolios().then((all) => {
      const featured = all.filter((p) => p.featured !== false);
      setProjects((featured.length > 0 ? featured : all).slice(0, 6));
    });
  }, []);

  const filtered = projects.filter((p) => {
    if (filter === "All") return true;
    const isEvent =
      p.category.toLowerCase().includes("wedding") ||
      p.category.toLowerCase().includes("event") ||
      p.category.toLowerCase().includes("stage");
    return filter === "Events" ? isEvent : !isEvent;
  });

  if (projects.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-zinc-50 border-t border-b border-zinc-200">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] font-bold text-orion-orange block mb-2">
              FEATURED PORTFOLIO
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-zinc-950">
              Signature Productions &amp; Spaces
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", "Events", "Interiors"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  filter === tab
                    ? "bg-zinc-950 text-white"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:border-orion-orange"
                }`}
              >
                {tab === "All"
                  ? "All Work"
                  : tab === "Events"
                  ? "Event Production"
                  : "Interior Architecture"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="h-60 overflow-hidden bg-zinc-100">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-orion-orange">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-900 mt-1">{project.title}</h3>
                  {project.location && (
                    <p className="text-xs text-zinc-500 mt-1 inline-flex items-center gap-1">
                      <TbMapPin className="w-3.5 h-3.5 text-orion-orange" />
                      {project.location}
                    </p>
                  )}
                  <p className="text-xs text-zinc-600 mt-2.5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 flex justify-between items-center">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-900 hover:text-orion-orange transition-colors"
                  >
                    <span>Inquire Similar</span>
                    <span className="w-7 h-7 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center transition-colors">
                      <TbArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
          >
            <span>View Complete Portfolio</span>
            <span className="w-8 h-8 rounded-full bg-orion-orange text-zinc-950 inline-flex items-center justify-center transition-transform group-hover:rotate-12">
              <TbArrowUpRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
