import { useEffect, useState } from "react";
import { TbQuote, TbStarFilled } from "react-icons/tb";
import { fetchTestimonials } from "../services/cmsService";
import type { TestimonialItem } from "../types/cms";

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);

  useEffect(() => {
    fetchTestimonials(true).then(setTestimonials);
  }, []);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-zinc-50 border-t border-b border-zinc-200 text-zinc-900">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-zinc-200 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] font-bold text-orion-orange block mb-2">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-zinc-950">
              Trusted by Families &amp; Enterprises
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
            Real stories from homeowners, corporate leaders, and wedding families across Andhra Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-zinc-200 rounded-2xl p-7 flex flex-col justify-between shadow-xs hover:border-orion-orange/70 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1 text-orion-orange">
                    {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                      <TbStarFilled key={idx} className="w-4 h-4" />
                    ))}
                  </div>
                  <TbQuote className="w-7 h-7 text-zinc-200" />
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed">
                  &ldquo;{item.description}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-100">
                <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{item.workingtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
