export default function CompanySection() {
  const partners = [
    { name: "Intel", src: "/image/intel.png" },
    { name: "Nike", src: "/image/nike.png" },
    { name: "Samsung", src: "/image/samsung.png" },
    { name: "Oracle", src: "/image/oracle.png" },
    { name: "Siemens", src: "/image/siemens.png" },
  ];

  return (
    <section className="py-8 bg-zinc-100 border-b border-zinc-200">
      <p className="text-xs uppercase tracking-widest text-center text-zinc-500 font-semibold mb-6">
        Trusted for landmark spaces and prestigious celebrations
      </p>
      <div className="container flex flex-wrap items-center justify-center lg:justify-between gap-8 md:gap-12">
        {partners.map((p, idx) => (
          <img
            key={idx}
            src={p.src}
            alt={p.name}
            className="h-7 w-auto object-contain opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          />
        ))}
      </div>
    </section>
  );
}
