import { Link } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function CatalogSwiperSection() {
  const slides = [
    { src: "/image/swiper1.jpg", alt: "Living Space Showcase" },
    { src: "/image/swiper2.jpg", alt: "Executive Office Suite" },
    { src: "/image/swiper3.jpg", alt: "Bespoke Dining Layout" },
    { src: "/image/swiper4.jpg", alt: "Minimalist Lounge" },
    { src: "/image/swiper5.jpg", alt: "Modern Bedroom Design" },
  ];

  return (
    <section className="py-16 lg:py-28 bg-white">
      <div className="container grid pb-12 lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="py-2 text-4xl font-extrabold lg:text-6xl text-orion-orange">
            Modern Classic
          </h2>
          <p className="text-xs uppercase tracking-widest font-semibold text-zinc-400 mt-2">
            DESIGNED FOR ENDURING BEAUTY
          </p>
        </div>
        <div>
          <h3 className="pb-4 text-xl text-zinc-900 font-bold tracking-wide uppercase">
            Curated Spaces That Combine Structure and Warmth
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 text-zinc-600 gap-6 text-sm leading-relaxed">
            <p>
              From residential floor plans to large-scale wedding pavilions, our approach centers on proportion, durable materials, and natural illumination.
            </p>
            <div>
              <p>
                Each project reflects a distinct aesthetic vocabulary tailored to client lifestyle and regional climate conditions in coastal Andhra Pradesh.
              </p>
              <Link
                to="/gallery"
                className="group inline-flex items-center gap-2 pt-4 text-xs font-bold text-zinc-900 hover:text-orion-orange transition-colors uppercase tracking-wider"
              >
                <span>View Gallery</span>
                <span className="w-7 h-7 rounded-full bg-zinc-100 text-zinc-900 group-hover:bg-orion-orange group-hover:text-zinc-950 inline-flex items-center justify-center transition-colors">
                  <TbArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-4 md:px-8">
        <Swiper
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          modules={[Autoplay]}
          loop={true}
          className="pb-6"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className="overflow-hidden rounded-xl shadow-md bg-zinc-100">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-72 md:h-80 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
