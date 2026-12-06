import { Link } from "react-router-dom";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="sticky inset-x-0 top-0 z-40 bg-zinc-100/80 backdrop-blur-md border-b border-zinc-200">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex flex-col">
          <span className="text-xl md:text-2xl font-extrabold tracking-[0.15em] text-zinc-950">
            HAANAV <span className="text-orion-orange">EVIORS</span>
          </span>
          <span className="text-[9px] tracking-[0.25em] text-zinc-500 uppercase font-medium mt-0.5">
            Spaces &amp; Experiences • Bhimavaram
          </span>
        </Link>

        <Navigation />
      </div>
    </header>
  );
}
