import { useEffect, useState } from "react";
import { fetchGallery } from "../services/cmsService";
import type { GalleryItem } from "../types/cms";

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetchGallery().then(setItems);
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(items.map((i) => i.category))).filter(Boolean),
  ];

  const filtered =
    category === "All" ? items : items.filter((i) => i.category === category);

  return (
    <div>
      <div className="relative bg-[url('/image/backgroundproject.jpg')] bg-center bg-cover min-h-[300px] lg:min-h-[380px] flex items-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" />
        <div className="container relative z-10 py-16 text-center lg:text-left">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-orion-orange block mb-2">
            VISUAL ARCHIVE
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-widest text-white">
            PROJECT GALLERY
          </h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                category === cat
                  ? "bg-zinc-950 text-white"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl shadow-md group bg-zinc-100 aspect-4/3"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] uppercase tracking-widest font-bold text-orion-orange">
                  {item.category}
                </span>
                <p className="text-sm font-bold">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
