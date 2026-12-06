import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-100 text-zinc-700 border-t border-zinc-200">
      <div className="container lg:grid lg:grid-cols-12 py-14 gap-12">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-[0.15em] text-zinc-950">
              HAANAV <span className="text-orion-orange">EVIORS</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] text-zinc-500 uppercase font-medium mt-0.5">
              Spaces &amp; Experiences
            </span>
          </Link>

          <p className="text-xs text-zinc-600 leading-relaxed max-w-sm mt-2">
            Boutique studio specializing in residential &amp; commercial interior architecture and luxury event production based in Bhimavaram, Andhra Pradesh.
          </p>
          <p className="text-xs font-semibold italic text-orion-orange">
            "We design experiences. You live them."
          </p>
        </div>

        <div className="lg:col-span-3 grid grid-cols-2 gap-6 text-xs">
          <div>
            <h4 className="pb-3 text-xs font-bold uppercase tracking-wider text-zinc-950">Navigation</h4>
            <div className="flex flex-col space-y-2">
              <Link className="hover:text-orion-orange transition-colors" to="/">Home</Link>
              <Link className="hover:text-orion-orange transition-colors" to="/projects">Projects</Link>
              <Link className="hover:text-orion-orange transition-colors" to="/about">About Us</Link>
              <Link className="hover:text-orion-orange transition-colors" to="/gallery">Gallery</Link>
              <Link className="hover:text-orion-orange transition-colors" to="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="pb-3 text-xs font-bold uppercase tracking-wider text-zinc-950">Services</h4>
            <div className="flex flex-col space-y-2 text-zinc-500">
              <span>Weddings</span>
              <span>Corporate Events</span>
              <span>Living Suites</span>
              <span>Commercial Offices</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-3 text-xs border-t lg:border-t-0 pt-6 lg:pt-0 border-zinc-200">
          <h4 className="pb-1 text-xs font-bold uppercase tracking-wider text-zinc-950">Office &amp; Contact</h4>
          
          <div className="flex items-start gap-2.5">
            <FaMapMarkerAlt className="text-orion-orange shrink-0 mt-0.5" />
            <span className="text-zinc-600">Bhimavaram, Andhra Pradesh, India</span>
          </div>

          <div className="flex items-center gap-2.5">
            <FaPhoneAlt className="text-orion-orange shrink-0" />
            <a href="tel:8179114167" className="text-zinc-600 hover:text-orion-orange transition-colors">
              +91 81791 14167
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <FaEnvelope className="text-orion-orange shrink-0" />
            <a href="mailto:haanaveviors@gmail.com" className="text-zinc-600 hover:text-orion-orange transition-colors">
              haanaveviors@gmail.com
            </a>
          </div>

          <div className="mt-2">
            <a
              href="https://wa.me/918179114167?text=Hello%20Haanav%20Eviors%20Team%2C%20I%20would%20like%20to%20inquire%20about..."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-950 hover:bg-zinc-800 text-white text-[11px] font-semibold tracking-wider uppercase rounded-full shadow transition-all hover:scale-105"
            >
              <FaWhatsapp className="text-green-400 text-sm" /> WhatsApp Inquiry
            </a>
          </div>
        </div>
      </div>

      <div className="py-6 bg-zinc-200 border-t border-zinc-300">
        <div className="container text-center text-zinc-500 text-xs lg:justify-between lg:flex items-center">
          <p>&copy; {currentYear} Haanav Eviors. All rights reserved.</p>
          <div className="space-x-6 mt-2 lg:mt-0">
            <Link className="hover:underline" to="/about">About Studio</Link>
            <Link className="hover:underline" to="/contact">Inquiries</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
