import { Link } from "react-router-dom";
import { TbArrowNarrowRight } from "react-icons/tb";

export default function CatalogueSection() {
  const items = [
    {
      id: "01",
      catagory: "BEDROOM SETUP",
      title: "Cozy Bedroom Suite",
      image: "/image/badroom.jpg",
      description: "Master bedroom suite with integrated lighting, custom joinery, and warm textures for relaxed living.",
    },
    {
      id: "02",
      catagory: "KITCHEN SETUP",
      title: "Neat & Clean Modular Kitchen",
      image: "/image/kitchen1.jpg",
      description: "Functional kitchen space with smart storage systems, durable counters, and ergonomic layouts.",
    },
    {
      id: "03",
      catagory: "LIVING SETUP",
      title: "Family Living Architecture",
      image: "/image/drowing.jpg",
      description: "Spacious living area featuring custom wall paneling, acoustic balance, and inviting ambient tones.",
    },
    {
      id: "04",
      catagory: "EVENT STAGE",
      title: "Bespoke Event Production",
      image: "/image/living.jpg",
      description: "Grand wedding stage and corporate setup tailored with floral art and scenographic illumination.",
    },
  ];

  return (
    <section className="border-t border-b border-zinc-200">
      <div className="grid gap-8 divide-zinc-200 lg:divide-x lg:gap-0 lg:grid-cols-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="relative overflow-hidden group bg-zinc-50">
            <div>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="absolute top-0 p-8 m-6 bg-white/90 backdrop-blur-md rounded-lg shadow-lg">
              <div className="flex justify-between pb-3">
                <p className="text-xs uppercase tracking-widest font-semibold text-zinc-500">
                  {item.catagory}
                </p>
                <span className="text-xs font-mono font-bold text-orion-orange">{item.id}</span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900">{item.title}</h4>
              <p className="py-3 text-xs text-zinc-600 leading-relaxed">{item.description}</p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-zinc-900 hover:text-orion-orange transition-colors"
              >
                <span>See Details</span>
                <span className="w-7 h-7 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center transition-colors">
                  <TbArrowNarrowRight className="text-base" />
                </span>
              </Link>
            </div>

            <div className="inset-0 flex-col items-center justify-end hidden gap-32 pb-16 text-xl transition duration-300 ease-in-out border-b-2 md:flex md:absolute group-hover:translate-y-full md:border-b-0 bg-zinc-100/95 pointer-events-none">
              <p className="tracking-widest -rotate-90 uppercase text-xs font-semibold text-zinc-600">
                {item.catagory}
              </p>
              <span className="text-orion-orange font-mono font-bold">{item.id}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
