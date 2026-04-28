 import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-500 to-indigo-700 text-white">

        <div className="max-w-6xl mx-auto px-6 py-24 text-center">

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Book Trusted Services <br />
            <span className="text-indigo-200">in Minutes ⚡</span>
          </h1>

          <p className="max-w-xl mx-auto text-indigo-100 mb-8">
            Professional home services at your doorstep.
            Fast booking, verified experts, zero hassle.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Button size="lg" onClick={() => navigate("/services")}>
              Book Now
            </Button>

            <Button size="lg" variant="secondary">
              How it works
            </Button>
          </div>

        </div>

      </section>

      {/* SERVICES */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-2xl font-bold text-center mb-10">
          Popular Services
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">

          {[
            { name: "Home Cleaning", price: "₹499" },
            { name: "Plumbing", price: "₹299" },
            { name: "Electrician", price: "₹399" },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
            >
              <h3 className="font-semibold text-lg mb-2">{s.name}</h3>
              <p className="text-indigo-600 font-bold mb-4">{s.price}</p>

              <Button
                size="sm"
                fullWidth
                onClick={() =>
                  navigate("/booking", { state: { service: s.name } })
                }
              >
                Book Now
              </Button>
            </div>
          ))}

        </div>

      </section>

      {/* WHY */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3 text-center">

          {["Fast Booking", "Verified Experts", "Affordable Pricing"].map((t, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl shadow-sm">
              <h3 className="font-semibold mb-2">{t}</h3>
              <p className="text-gray-500 text-sm">
                High quality service experience every time.
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default Home;