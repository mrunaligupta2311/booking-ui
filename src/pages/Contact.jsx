  import { useState } from "react";
import Button from "../components/Button";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-4">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Contact Us
          </h1>

          <p className="text-gray-500 max-w-xl mx-auto">
            Have questions or need help? Our team is here to assist you.
            Reach out anytime and we’ll get back to you quickly.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* LEFT - FORM */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border">

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full mt-1 border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full mt-1 border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Write your message..."
                    className="w-full mt-1 border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                  />
                </div>

                <Button type="submit" fullWidth>
                  Send Message
                </Button>

              </form>
            ) : (
              <div className="text-center py-10">

                <div className="text-green-500 text-4xl mb-3">✓</div>

                <h2 className="text-lg font-semibold mb-2">
                  Message Sent Successfully
                </h2>

                <p className="text-gray-500 text-sm mb-6">
                  Our team will contact you shortly.
                </p>

                <Button
                  variant="secondary"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </Button>

              </div>
            )}

          </div>

          {/* RIGHT - INFO CARDS */}
          <div className="space-y-6">

            {/* EMAIL */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
              <h3 className="font-semibold text-gray-800 mb-1">
                📧 Email Support
              </h3>
              <p className="text-gray-600 text-sm">
                support@bookify.com
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Response within 24 hours
              </p>
            </div>

            {/* PHONE */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
              <h3 className="font-semibold text-gray-800 mb-1">
                📞 Call Us
              </h3>
              <p className="text-gray-600 text-sm">
                +91 98765 43210
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Mon - Sat, 9:00 AM to 7:00 PM
              </p>
            </div>

            {/* ADDRESS */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
              <h3 className="font-semibold text-gray-800 mb-1">
                📍 Office
              </h3>
              <p className="text-gray-600 text-sm">
                Vadodara, Gujarat, India
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Serving multiple cities across India
              </p>
            </div>

            {/* TRUST BLOCK */}
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
              <h3 className="font-semibold text-blue-700 mb-2">
                Why Contact Us?
              </h3>

              <ul className="text-sm text-blue-600 space-y-1">
                <li>• Quick response from support team</li>
                <li>• Help with bookings & issues</li>
                <li>• Professional assistance</li>
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Contact;