import { Link } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";

export default function ContactSection() {
  return (
    <section className="bg-zinc-100 border-t border-zinc-200">
      <div className="container items-center text-center lg:text-left border-b border-zinc-200 lg:justify-between lg:flex py-14 gap-8">
        <div className="py-4">
          <p className="text-xl md:text-2xl font-medium text-zinc-600">Start Your Project</p>
          <h2 className="text-3xl text-orion-orange font-bold lg:text-5xl mt-1">
            Let's get in touch
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 mt-2 max-w-lg">
            Consult with our Bhimavaram design team for residential layouts, commercial projects, or wedding production.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 text-xs font-bold tracking-wider uppercase text-white rounded-full shadow-lg bg-zinc-950 hover:bg-zinc-800 transition-all hover:scale-105"
        >
          CONTACT US <TbArrowUpRight className="text-lg" />
        </Link>
      </div>
    </section>
  );
}
