  import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import Button from "../components/Button";
import ServiceCard from "../components/ServiceCard";

function Home() {
  const navigate = useNavigate();
  const videoRefs = useRef([]);

  // 🎯 Scroll-based autoplay (YouTube workaround)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const iframe = entry.target;

          if (entry.isIntersecting) {
            const src = iframe.getAttribute("data-src");
            iframe.src = src + "?autoplay=1&mute=1";
          } else {
            iframe.src = "";
          }
        });
      },
      { threshold: 0.6 }
    );

    videoRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      id: 1,
      name: "Home Cleaning",
      price: "₹499",
      desc: "Professional cleaning for your home.",
      img: "https://images.pexels.com/photos/4239037/pexels-photo-4239037.jpeg",
    },
    {
      id: 2,
      name: "Plumbing",
      price: "₹299",
      desc: "Quick and reliable plumbing solutions.",
      img: "https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg",
    },
    {
      id: 3,
      name: "Electrician",
      price: "₹399",
      desc: "Expert electrical repair and installation.",
      img: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg",
    },
  ];

  // ✅ YOUR REAL VIDEOS
  const videos = [
    {
      id: "GkTrrDJ9wZE",
      title: "Home Cleaning",
    },
    {
      id: "5R-jd3USKWs",
      title: "Plumbing",
    },
    {
      id: "sL9ANou0fLM",
      title: "Electrician",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* HERO */}
      <section className="relative rounded-2xl overflow-hidden mb-12 bg-gray-900 text-white">
        <div className="text-center py-20 px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Book Services Easily
          </h1>

          <p className="mb-6 max-w-md mx-auto text-gray-300">
            Fast, simple and reliable service booking platform.
          </p>

          <Button onClick={() => navigate("/services")}>
            Book Now
          </Button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold mb-8 text-center">
          Our Services
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {services.map((service) => (
            <div key={service.id}>
              <img
                src={service.img}
                alt={service.name}
                className="w-full h-44 object-cover rounded-xl mb-3"
              />

              <ServiceCard
                name={service.name}
                desc={service.desc}
                price={service.price}
                onBook={() =>
                  navigate("/booking", {
                    state: { service: service.name },
                  })
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="mb-14 bg-gray-50 p-8 rounded-2xl text-center">
        <h2 className="text-2xl font-bold mb-6">
          Why Choose Us
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="font-semibold text-lg">Fast Service</h3>
            <p className="text-gray-600 text-sm">
              Get your work done quickly without delays.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Trusted Experts</h3>
            <p className="text-gray-600 text-sm">
              Verified professionals with real experience.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Best Pricing</h3>
            <p className="text-gray-600 text-sm">
              Affordable rates with quality service.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold mb-8 text-center">
          What Our Customers Say
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Rahul Sharma",
              city: "Vadodara",
              text: "Very smooth booking experience. Service was on time and professional.",
            },
            {
              name: "Priya Patel",
              city: "Ahmedabad",
              text: "Booked within seconds. The technician was very skilled and polite.",
            },
            {
              name: "Amit Verma",
              city: "Surat",
              text: "Affordable pricing and great service quality. Highly recommended.",
            },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold mb-1">{item.name}</h4>
              <p className="text-xs text-gray-500 mb-2">{item.city}</p>
              <p className="text-gray-600 text-sm">“{item.text}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🎥 VIDEO SECTION */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold mb-6 text-center">
          See Our Services in Action
        </h2>

        <div className="space-y-10">
          {videos.map((video, index) => (
            <div key={index} className="rounded-xl overflow-hidden shadow-md">

              <iframe
                ref={(el) => (videoRefs.current[index] = el)}
                data-src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full h-[400px]"
              ></iframe>

              <p className="text-center mt-2 text-gray-600 font-medium">
                {video.title}
              </p>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;