import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { TbArrowUpRight } from "react-icons/tb";

const nav = [
  { href: "/", label: "HOME" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/about", label: "ABOUT US" },
  { href: "/gallery", label: "GALLERY" },
];

export default function Navigation() {
  const { pathname } = useLocation();
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <button
        className="block lg:hidden z-50 p-2 text-zinc-900 cursor-pointer"
        onClick={() => setOpen(!isOpen)}
        aria-label="Toggle navigation menu"
      >
        <svg
          className={`fill-current h-4 w-4 ${isOpen ? "hidden" : "block"}`}
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
        </svg>
        <svg
          className={`fill-current h-4 w-4 ${isOpen ? "block" : "hidden"}`}
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z" />
        </svg>
      </button>

      <nav
        className={`lg:flex gap-x-8 items-center transform transition ${
          isOpen
            ? "flex flex-col px-8 py-12 z-50 gap-y-6 fixed inset-y-0 bg-white right-0 w-64 shadow-2xl translate-x-0"
            : "hidden max-md:translate-x-full"
        }`}
      >
        {nav.map(({ href, label }) => (
          <Link
            key={href}
            to={href}
            onClick={() => setOpen(false)}
            className={`text-sm tracking-wider uppercase transition-colors ${
              pathname === href
                ? "text-orion-orange font-bold"
                : "text-zinc-700 hover:text-orion-orange"
            }`}
          >
            {label}
          </Link>
        ))}

        <Link
          to="/contact"
          onClick={() => setOpen(false)}
          className="lg:hidden inline-flex items-center justify-center px-5 py-2.5 font-medium text-white bg-zinc-950 rounded-full shadow hover:bg-zinc-800 text-xs tracking-wider uppercase mt-4"
        >
          Contact Us <TbArrowUpRight className="w-4 h-4 ml-1.5" />
        </Link>
      </nav>

      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <Link
        to="/contact"
        className="items-center hidden px-5 py-2 font-medium text-orion-orange hover:text-white bg-white hover:bg-orion-orange border border-orion-orange rounded-full shadow-xs lg:inline-flex transition-all duration-300 text-xs tracking-wider uppercase"
      >
        Contact Us <TbArrowUpRight className="w-4 h-4 ml-1.5" />
      </Link>
    </>
  );
}
