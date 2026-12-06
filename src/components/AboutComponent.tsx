import { Link } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";

export default function AboutComponent() {
  return (
    <section className="container py-16 lg:py-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-zinc-200 mb-12 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">
            Boutique Philosophy
          </span>
          <h2 className="py-2 text-3xl font-extrabold leading-tight text-orion-orange lg:text-5xl">
            Spaces &amp; Celebrations <br />Given Harmony
          </h2>
        </div>
        <p className="text-xs uppercase tracking-widest font-bold text-zinc-400">
          EVENT MANAGEMENT &amp; INTERIORS • BHIMAVARAM
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 place-items-center">
        <div>
          <img
            src="/image/aboutfront.png"
            alt="Haanav Eviors studio showcase"
            className="w-full h-auto rounded-lg shadow-xl"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h3 className="text-xl md:text-2xl font-bold text-zinc-900 mb-4">
            "We design experiences. You live them."
          </h3>
          <p className="text-zinc-600 text-sm md:text-base leading-relaxed mb-5">
            Haanav Eviors is a multidisciplinary event management house and interior architecture studio based in Bhimavaram, Andhra Pradesh. We orchestrate bespoke weddings, corporate summits, and live stage productions alongside custom residential and commercial interiors across coastal Andhra.
          </p>
          <p className="text-zinc-600 text-sm md:text-base leading-relaxed mb-7">
            From structural mandap pavilions and wide-span LED corporate stages to warm timber joinery and illuminated living sanctuaries, every project is engineered from first sketch to final handover.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
            >
              <span>About Our Studio</span>
              <span className="w-8 h-8 rounded-full bg-orion-orange text-zinc-950 inline-flex items-center justify-center transition-transform group-hover:rotate-12">
                <TbArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-white border border-zinc-300 text-zinc-900 hover:border-orion-orange text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Plan With Us</span>
              <span className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center transition-colors">
                <TbArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-6 pt-2">
            <img src="/image/awards.png" alt="Design recognition" className="h-20 w-auto object-contain" />
            <img src="/image/awards1.png" alt="Design excellence" className="h-20 w-auto object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
