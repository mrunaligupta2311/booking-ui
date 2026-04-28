 import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Services() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleBooking = (category, serviceName) => {
    navigate("/booking", {
      state: {
        service: category,
        subService: serviceName,
      },
    });
  };

  const services = [
    { category: "Home Cleaning", name: "Full Home Deep Cleaning", price: "₹1499", badge: "Most Booked" },
    { category: "Home Cleaning", name: "Kitchen Deep Cleaning", price: "₹599" },
    { category: "Home Cleaning", name: "Bathroom Cleaning", price: "₹399", badge: "Popular" },
    { category: "Home Cleaning", name: "Sofa Cleaning", price: "₹499" },

    { category: "Plumbing", name: "Leak Fix", price: "₹199", badge: "Popular" },
    { category: "Plumbing", name: "Tap Installation", price: "₹149" },
    { category: "Plumbing", name: "Pipe Repair", price: "₹249" },
    { category: "Plumbing", name: "Drain Cleaning", price: "₹299" },

    { category: "Electrician", name: "Fan Installation", price: "₹199" },
    { category: "Electrician", name: "Switch Repair", price: "₹149" },
    { category: "Electrician", name: "Wiring Issue Fix", price: "₹299", badge: "Most Booked" },
    { category: "Electrician", name: "Light Installation", price: "₹149" },
  ];

  const filtered = services.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = filtered.reduce((acc, service) => {
    if (!acc[service.category]) acc[service.category] = [];
    acc[service.category].push(service);
    return acc;
  }, {});

  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3">
            Explore Services
          </h1>
          <p className="text-gray-500">
            Book trusted professionals at transparent pricing
          </p>
        </div>

        {/* SEARCH */}
        <div className="mb-12 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-5 py-3 rounded-2xl border bg-white shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>

        {/* SERVICES */}
        <div className="space-y-12">

          {Object.keys(grouped).map((category) => (
            <div key={category}>

              {/* Category Title */}
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                {category}
              </h2>

              {/* Grid */}
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">

                {grouped[category].map((service, i) => (
                  <div
                    key={i}
                    className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                  >

                    {/* Top */}
                    <div>

                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-800">
                          {service.name}
                        </h3>

                        {service.badge && (
                          <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-gray-500 mb-4">
                        {service.price === "Custom"
                          ? "Custom pricing available"
                          : "Starting from"}
                      </p>

                    </div>

                    {/* Bottom */}
                    <div className="flex items-center justify-between">

                      <p className="text-indigo-600 font-bold">
                        {service.price}
                      </p>

                      <Button
                        size="sm"
                        onClick={() =>
                          handleBooking(service.category, service.name)
                        }
                      >
                        Book
                      </Button>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Services;