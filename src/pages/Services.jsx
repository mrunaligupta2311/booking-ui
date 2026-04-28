  import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Services() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState({});
  const navigate = useNavigate();

  // ✅ FIXED (dynamic data send karega)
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
    { category: "Home Cleaning", name: "Carpet Cleaning", price: "₹399" },
    { category: "Home Cleaning", name: "Window Cleaning", price: "₹299" },
    { category: "Home Cleaning", name: "Water Tank Cleaning", price: "₹899" },
    { category: "Home Cleaning", name: "Office Cleaning", price: "₹1999" },
    { category: "Home Cleaning", name: "Move-in / Move-out Cleaning", price: "₹2499" },
    { category: "Home Cleaning", name: "Other Cleaning Service", price: "Custom" },

    { category: "Plumbing", name: "Leak Fix", price: "₹199", badge: "Popular" },
    { category: "Plumbing", name: "Tap Installation", price: "₹149" },
    { category: "Plumbing", name: "Pipe Repair", price: "₹249" },
    { category: "Plumbing", name: "Bathroom Fitting", price: "₹499" },
    { category: "Plumbing", name: "Drain Cleaning", price: "₹299" },
    { category: "Plumbing", name: "Toilet Repair", price: "₹249" },
    { category: "Plumbing", name: "Water Motor Repair", price: "₹499" },
    { category: "Plumbing", name: "Geyser Installation", price: "₹399" },
    { category: "Plumbing", name: "Water Pipeline Setup", price: "₹999" },
    { category: "Plumbing", name: "Other Plumbing Service", price: "Custom" },

    { category: "Electrician", name: "Fan Installation", price: "₹199" },
    { category: "Electrician", name: "Switch Repair", price: "₹149" },
    { category: "Electrician", name: "Wiring Issue Fix", price: "₹299", badge: "Most Booked" },
    { category: "Electrician", name: "Full Electrical Check", price: "₹499" },
    { category: "Electrician", name: "Light Installation", price: "₹149" },
    { category: "Electrician", name: "Inverter Setup", price: "₹699" },
    { category: "Electrician", name: "AC Power Issue Fix", price: "₹399" },
    { category: "Electrician", name: "Doorbell Installation", price: "₹199" },
    { category: "Electrician", name: "Fuse Repair", price: "₹149" },
    { category: "Electrician", name: "Other Electrical Service", price: "Custom" },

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

  const toggleCategory = (category) => {
    setExpanded((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Explore Services
          </h1>
          <p className="text-gray-500">
            Book trusted professionals at transparent pricing
          </p>
        </div>

        <div className="mb-12 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="space-y-10">

          {Object.keys(grouped).map((category) => {
            const isExpanded = expanded[category];
            const visibleServices = isExpanded
              ? grouped[category]
              : grouped[category].slice(0, 3);

            return (
              <div key={category} className="bg-white p-6 rounded-2xl shadow-sm">

                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {category}
                  </h2>

                  <button
                    onClick={() => toggleCategory(category)}
                    className="text-blue-600 text-sm font-medium hover:underline"
                  >
                    {isExpanded ? "Show Less ↑" : "See All →"}
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">

                  {visibleServices.map((service, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center p-4 rounded-xl border hover:shadow-md transition bg-gray-50"
                    >
                      <div>

                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-800">
                            {service.name}
                          </h3>

                          {service.badge && (
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-gray-500">
                          {service.price === "Custom" ? "Custom pricing" : "Starting from"}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-blue-600 font-bold mb-2">
                          {service.price}
                        </p>

                        {/* ✅ WORKING BUTTON */}
                        <button
                          onClick={() =>
                            handleBooking(service.category, service.name)
                          }
                          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg text-sm"
                        >
                          Book
                        </button>

                      </div>
                    </div>
                  ))}

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </div>
  );
}

export default Services;