import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";
import { DEFAULT_SETTINGS } from "../data/defaultData";
import { fetchSiteSettings } from "../services/cmsService";
import type { SiteSettings } from "../types/cms";

export default function HeroSection() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    fetchSiteSettings().then(setSettings);
  }, []);

  return (
    <section className="bg-zinc-50 border-b border-zinc-200 overflow-hidden">
      <div className="container py-12 lg:py-16 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center relative">
        {/* Left Copy */}
        <div className="lg:col-span-6 text-center lg:text-left z-10">
          <p className="tracking-widest text-xs uppercase font-bold text-zinc-500 mb-3">
            {settings.heroEyebrow}
          </p>
          <h1 className="py-2 text-3xl font-extrabold leading-tight text-zinc-950 xl:text-5xl lg:text-4xl">
            Where <span className="text-orion-orange">Grand Events</span> Meet{" "}
            <span className="text-orion-orange">Timeless Interiors</span>
          </h1>
          <p className="py-4 text-zinc-600 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
            {settings.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 text-white text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg bg-zinc-950 hover:bg-zinc-800 transition-all hover:scale-105"
            >
              <span>Explore Portfolio</span>
              <span className="w-8 h-8 rounded-full bg-orion-orange text-zinc-950 inline-flex items-center justify-center transition-transform group-hover:rotate-12">
                <TbArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 text-zinc-900 border border-zinc-300 hover:border-orion-orange text-xs font-semibold tracking-wider uppercase rounded-full bg-white transition-all hover:scale-105"
            >
              <span>Book Consultation</span>
              <span className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center transition-colors">
                <TbArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Right Dual Light-Themed Visual Showcase: Event Management + Interior Architecture */}
        <div className="lg:col-span-6 mt-10 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Link
            to="/projects?category=Bespoke%20Weddings"
            className="group rounded-2xl overflow-hidden shadow-md bg-white border border-zinc-200 flex flex-col hover:shadow-xl transition-all"
          >
            <div className="aspect-[4/4] overflow-hidden bg-zinc-100">
              <img
                src="/assets/hero_telugu_wedding.png"
                alt="Event management and stage production by Haanav Eviors"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3 bg-white">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-orion-orange block">
                  EVENT MANAGEMENT
                </span>
                <h2 className="text-sm font-bold text-zinc-900 mt-0.5">
                  Weddings &amp; Stage Production
                </h2>
              </div>
              <span className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center shrink-0 transition-colors">
                <TbArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          <Link
            to="/projects?category=Residential%20Interiors"
            className="group rounded-2xl overflow-hidden shadow-md bg-white border border-zinc-200 flex flex-col sm:translate-y-4 hover:shadow-xl transition-all"
          >
            <div className="aspect-[4/4] overflow-hidden bg-zinc-100">
              <img
                src="/assets/hero_andhra_interior.png"
                alt="Interior architecture and bespoke spaces by Haanav Eviors"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3 bg-white">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-orion-orange block">
                  INTERIOR ARCHITECTURE
                </span>
                <h2 className="text-sm font-bold text-zinc-900 mt-0.5">
                  Residential &amp; Commercial
                </h2>
              </div>
              <span className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center shrink-0 transition-colors">
                <TbArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
