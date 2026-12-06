import { Link } from "react-router-dom";
import { TbArrowUpRight, TbCheck } from "react-icons/tb";

const disciplines = [
  {
    eyebrow: "DIVISION 01 • EVENT MANAGEMENT & PRODUCTION",
    title: "Bespoke Weddings, Corporate Summits & Stagecraft",
    description:
      "End-to-end spatial storytelling for milestone celebrations and enterprise gatherings across coastal Andhra Pradesh. We engineer everything from structural mandap pavilions to wide-span LED stages.",
    image: "/assets/hero_telugu_wedding.png",
    highlights: [
      "Grand Wedding Mandaps, Floral Tunnels & Theme Scenography",
      "Corporate Conventions, LED Walls, Audio & Truss Lighting",
      "Turnkey Venue Styling, Hospitality Lounges & On-Site Execution",
    ],
    ctaLabel: "Plan Your Event",
    ctaTo: "/contact",
    projectsTo: "/projects?category=Corporate%20Events",
  },
  {
    eyebrow: "DIVISION 02 • INTERIOR ARCHITECTURE",
    title: "Residential Sanctuaries & Commercial Workspaces",
    description:
      "Precision-planned interiors that balance natural illumination, custom timber joinery, and enduring stone finishes—tailored to your lifestyle and brand identity.",
    image: "/assets/hero_andhra_interior.png",
    highlights: [
      "Complete Home Interiors, Modular Kitchens & Master Suites",
      "Executive Offices, Retail Showrooms & Acoustic Partitions",
      "3D Visualization, Material Curation & Turnkey Contracting",
    ],
    ctaLabel: "Design Your Space",
    ctaTo: "/contact",
    projectsTo: "/projects?category=Residential%20Interiors",
  },
];

export default function ServicesHighlightSection() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-zinc-200">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-zinc-200 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] font-bold text-orion-orange block mb-2">
              OUR TWO PILLARS
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-zinc-950">
              Events &amp; Interiors Under One Roof
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
            Whether orchestrating a 500-guest celebration or crafting a private residence, the same architectural rigor guides every detail.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {disciplines.map((item) => (
            <div
              key={item.eyebrow}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 overflow-hidden flex flex-col shadow-xs hover:shadow-lg transition-shadow"
            >
              <div className="h-64 overflow-hidden bg-zinc-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-bold text-orion-orange">
                    {item.eyebrow}
                  </span>
                  <h3 className="text-xl lg:text-2xl font-extrabold text-zinc-950 mt-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-xs font-medium text-zinc-700">
                        <TbCheck className="w-4 h-4 text-orion-orange shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-zinc-200 flex flex-wrap items-center gap-4">
                  <Link
                    to={item.ctaTo}
                    className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
                  >
                    <span>{item.ctaLabel}</span>
                    <span className="w-7 h-7 rounded-full bg-orion-orange text-zinc-950 inline-flex items-center justify-center transition-transform group-hover:rotate-12">
                      <TbArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                  <Link
                    to={item.projectsTo}
                    className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-900 hover:text-orion-orange transition-colors"
                  >
                    <span>See Related Work</span>
                    <span className="w-7 h-7 rounded-full bg-white border border-zinc-200 text-zinc-900 group-hover:bg-orion-orange group-hover:border-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center transition-colors">
                      <TbArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
