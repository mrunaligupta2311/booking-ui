 import { Link, useLocation } from "react-router-dom";
import Button from "./Button";

function Navbar() {
  const { pathname } = useLocation();

  const linkStyle = (path) =>
    `px-3 py-2 text-sm font-medium transition ${
      pathname === path
        ? "text-blue-600"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="w-full border-b bg-white sticky top-0 z-50">

      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-xl font-bold text-blue-600">
            Bookify
          </h1>
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/" className={linkStyle("/")}>
            Home
          </Link>
          <Link to="/services" className={linkStyle("/services")}>
            Services
          </Link>
          <Link to="/contact" className={linkStyle("/contact")}>
            Contact
          </Link>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <Link to="/services">
            <Button>
              Book Now
            </Button>
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;