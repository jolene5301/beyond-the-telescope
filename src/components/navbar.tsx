import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <nav className="mx-auto flex h-24 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/btt-logo.png"      
            alt="Beyond the Telescope"
            className="h-12 w-12 rounded"
          />
          <span className="text-2xl font-bold tracking-tight text-white">
            Beyond the Telescope
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/about">
            <img
              src="/profile.jpg"
              alt="author"
              className="h-10 w-10 rounded-full hover:opacity-80 transition-all duration-200"
            />
          </Link>

        </div>
      </nav>
    </header>
  );
}
