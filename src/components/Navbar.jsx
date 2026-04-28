 import { Link, useLocation } from "react-router-dom";
import Button from "./Button";

function Navbar() {
  const { pathname } = useLocation();

  const linkStyle = (path) =>
    `px-3 py-2 text-sm font-medium transition ${
      pathname === path
        ? "text-indigo-600"
        : "text-gray-600 hover:text-indigo-600"
    }`;

  return (
    <nav className="w-full border-b bg-white/80 backdrop-blur sticky top-0 z-50">

      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
            Bookify
          </h1>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className={linkStyle("/")}>Home</Link>
          <Link to="/services" className={linkStyle("/services")}>Services</Link>
          <Link to="/contact" className={linkStyle("/contact")}>Contact</Link>
        </div>

        {/* CTA */}
        <Link to="/services">
          <Button size="sm">
            Book Now
          </Button>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;