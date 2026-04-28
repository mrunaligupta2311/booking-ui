  import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import Button from "./Button";

function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const linkStyle = (path) =>
    `block px-4 py-2 ${
      pathname === path
        ? "text-indigo-600 font-semibold"
        : "text-gray-600"
    }`;

  return (
    <nav className="w-full bg-white border-b sticky top-0 z-50">

      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">

        <h1 className="text-lg font-bold text-indigo-600">Bookify</h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-4 items-center">
          <Link to="/" className={linkStyle("/")}>Home</Link>
          <Link to="/services" className={linkStyle("/services")}>Services</Link>
          <Link to="/contact" className={linkStyle("/contact")}>Contact</Link>
          <Link to="/services">
            <Button size="sm">Book</Button>
          </Link>
        </div>

        {/* Mobile Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-3 space-y-2">
          <Link to="/" className={linkStyle("/")}>Home</Link>
          <Link to="/services" className={linkStyle("/services")}>Services</Link>
          <Link to="/contact" className={linkStyle("/contact")}>Contact</Link>
          <Link to="/services">
            <Button fullWidth size="sm">Book Now</Button>
          </Link>
        </div>
      )}

    </nav>
  );
}

export default Navbar;