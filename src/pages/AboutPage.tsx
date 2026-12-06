import { Link } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";

export default function AboutPage() {
  const team = [
    {
      name: "PRINCIPAL DESIGN",
      role: "Spatial Planning & Layouts",
      image: "/image/profile1.jpg",
      desc: "Balancing structural proportions, functional flows, and refined material palettes.",
    },
    {
      name: "EVENT PRODUCTION",
      role: "Scenography & Staging",
      image: "/image/profile2.jpg",
      desc: "Translating ceremonial visions into grand floral, lighting, and stage realities.",
    },
    {
      name: "SITE COORDINATION",
      role: "Execution & Fit-Outs",
      image: "/image/profile3.jpg",
      desc: "On-site quality management, vendor synchronization, and precision handover.",
    },
  ];

  return (
    <div>
      <div className="relative bg-[url('/image/about.jpg')] bg-center bg-cover min-h-[360px] lg:min-h-[460px] flex items-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" />
        <div className="container relative z-10 py-20 text-center lg:text-left">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-orion-orange block mb-3">
            WHO ARE WE?
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-widest text-white">
            ABOUT HAANAV EVIORS
          </h1>
        </div>
      </div>

      <div className="container py-12 lg:py-20">
        <div className="pb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-zinc-900 leading-tight">
            We merge <span className="text-orion-orange">Event Management</span> with{" "}
            <span className="text-orion-orange">Interior Architecture</span>
          </h2>
          <p className="text-base lg:text-lg text-zinc-600 font-medium mt-6 leading-relaxed">
            Haanav Eviors provides end-to-end event production and architectural design solutions for bespoke weddings, corporate summits, residential homes, and commercial offices. Based in Bhimavaram, we serve clients across Andhra Pradesh with dedication to craft and timeless elegance.
          </p>
        </div>

        <div className="items-center lg:flex gap-12 py-8">
          <div className="w-full lg:w-1/2">
            <img
              src="/image/gallery1123.jpg"
              alt="Haanav Eviors design work"
              className="w-full rounded-2xl shadow-xl object-cover h-[450px]"
            />
          </div>
          <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
            <h3 className="text-2xl font-bold text-zinc-900 mb-4">
              Crafting Enduring Spaces &amp; Milestone Events
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed mb-4">
              We believe great design goes beyond visual surfaces. It transforms the way families gather, teams collaborate, and milestone memories are preserved. In every residential project, we evaluate circulation, natural airflow, and custom cabinetry to create seamless everyday comfort.
            </p>
            <p className="text-zinc-600 text-sm leading-relaxed mb-6">
              Our event wing brings this same structural precision to transient architectures—designing custom mandap structures, immersive entrance tunnels, and sophisticated corporate stages with acoustic and lighting finesse.
            </p>
            <p className="text-base font-bold text-zinc-900 mb-6 italic">
              "We design experiences. You live them."
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 text-xs font-bold tracking-wider uppercase text-white rounded-full shadow-lg bg-zinc-950 hover:bg-zinc-800 transition-all hover:scale-105"
            >
              <span>Consult With Us</span>
              <span className="w-8 h-8 rounded-full bg-orion-orange text-zinc-950 inline-flex items-center justify-center transition-transform group-hover:rotate-12">
                <TbArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        <div className="pt-16 lg:pt-24">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-orion-orange block mb-2">
              DISCIPLINE &amp; LEADERSHIP
            </span>
            <h3 className="text-3xl font-bold tracking-wider text-zinc-900">
              OUR PILLARS
            </h3>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="border border-zinc-200 rounded-xl p-8 text-center bg-zinc-50 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover shadow-md mb-6"
                />
                <h4 className="text-lg font-bold text-zinc-900">{member.name}</h4>
                <p className="text-xs text-orion-orange font-semibold uppercase tracking-wider mt-1 mb-3">
                  {member.role}
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
