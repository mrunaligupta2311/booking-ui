 import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Services() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const services = [
    { category: "Cleaning", name: "Full Home Cleaning", price: "₹1499" },
    { category: "Cleaning", name: "Kitchen Cleaning", price: "₹599" },
    { category: "Plumbing", name: "Leak Fix", price: "₹199" },
    { category: "Electrician", name: "Fan Installation", price: "₹199" },
  ];

  const filtered = services.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-3xl font-bold text-center mb-8">
          Explore Services
        </h1>

        <input
          type="text"
          placeholder="Search services..."
          className="w-full mb-10 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-400"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">

          {filtered.map((s, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition"
            >
              <h3 className="font-semibold mb-2">{s.name}</h3>
              <p className="text-indigo-600 font-bold mb-4">{s.price}</p>

              <Button
                size="sm"
                onClick={() =>
                  navigate("/booking", {
                    state: { service: s.category, subService: s.name },
                  })
                }
              >
                Book
              </Button>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Services;