  import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-16">

      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-sm">

        {/* Brand */}
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-2">
            Bookify
          </h2>
          <p className="text-gray-600">
            Simple and fast service booking platform.
            Book your services in just a few clicks.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <div className="flex flex-col gap-1 text-gray-600">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/services" className="hover:text-blue-600">Services</Link>
            <Link to="/booking" className="hover:text-blue-600">Book Now</Link>
            <Link to="/contact" className="hover:text-blue-600">Contact</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p className="text-gray-600">support@bookify.com</p>
          <p className="text-gray-600">+91 98765 43210</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-xs text-gray-500 border-t py-4">
        © 2026 Bookify. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;