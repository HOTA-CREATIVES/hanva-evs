import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { TbArrowNarrowRight, TbMapPin } from "react-icons/tb";
import { fetchPortfolios } from "../services/cmsService";
import type { PortfolioItem } from "../types/cms";

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "All";

  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolios().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))).filter(Boolean),
  ];

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (cat: string) => {
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div>
      <div className="relative bg-[url('/image/backgroundproject.jpg')] bg-center bg-cover min-h-[360px] lg:min-h-[460px] flex items-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" />
        <div className="container relative z-10 py-20 text-center lg:text-left">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-orion-orange block mb-3">
            PORTFOLIO SHOWCASE
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-widest text-white">
            OUR PROJECTS
          </h1>
          <p className="text-sm text-zinc-300 mt-3 max-w-xl mx-auto lg:mx-0">
            Explore our bespoke wedding stages, corporate summits, residential sanctuaries, and commercial interiors.
          </p>
        </div>
      </div>

      <div className="container py-14">
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-zinc-950 text-white"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-zinc-500">
            Loading portfolio projects...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-zinc-500">
            No projects found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl group shadow-sm bg-white border border-zinc-200 overflow-hidden flex flex-col hover:shadow-lg transition-all"
              >
                <div className="h-72 overflow-hidden bg-zinc-100">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-orion-orange mb-1 block">
                      {project.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-zinc-900">
                      {project.title}
                    </h3>
                    {project.location && (
                      <p className="text-xs text-zinc-500 mt-1 inline-flex items-center gap-1">
                        <TbMapPin className="w-3.5 h-3.5 text-orion-orange" />
                        {project.location}
                      </p>
                    )}
                    <p className="text-xs text-zinc-600 mt-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-zinc-100 flex justify-between items-center">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-900 hover:text-orion-orange transition-colors"
                    >
                      <span>Inquire Similar Project</span>
                      <span className="w-7 h-7 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center transition-colors">
                        <TbArrowNarrowRight className="text-base" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
