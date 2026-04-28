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
<section className="relative overflow-hidden rounded-3xl mb-16">

  {/* Background Gradient */}
  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-500 opacity-90"></div>

  {/* Content */}
  <div className="relative text-center py-24 px-6 text-white">

    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
      Book Trusted Services <br />
      In Minutes ⚡
    </h1>

    <p className="mb-8 max-w-lg mx-auto text-indigo-100">
      Fast, reliable and professional home services at your doorstep.
      No hassle, no waiting.
    </p>

    <div className="flex justify-center gap-4 flex-wrap">
      <Button size="lg" onClick={() => navigate("/services")}>
        Book Now
      </Button>

      <Button
        size="lg"
        variant="secondary"
        onClick={() => navigate("/services")}
      >
        Explore Services
      </Button>
    </div>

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
<section className="mb-16">
  <h2 className="text-2xl font-bold mb-10 text-center">
    Why Choose Us
  </h2>

  <div className="grid gap-6 md:grid-cols-3">

    {[
      {
        title: "Fast Service",
        desc: "Get your work done quickly without delays.",
      },
      {
        title: "Trusted Experts",
        desc: "Verified professionals with real experience.",
      },
      {
        title: "Best Pricing",
        desc: "Affordable rates with quality service.",
      },
    ].map((item, i) => (
      <div
        key={i}
        className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
      >
        <h3 className="font-semibold text-lg mb-2">
          {item.title}
        </h3>
        <p className="text-gray-600 text-sm">
          {item.desc}
        </p>
      </div>
    ))}

  </div>
</section>

{/* TESTIMONIALS */}
<section className="mb-16">
  <h2 className="text-2xl font-bold mb-10 text-center">
    What Our Customers Say
  </h2>

  <div className="grid gap-6 md:grid-cols-3">

    {[
      {
        name: "Rahul Sharma",
        text: "Very smooth booking experience. Service was on time and professional.",
      },
      {
        name: "Priya Patel",
        text: "Booked within seconds. The technician was very skilled and polite.",
      },
      {
        name: "Amit Verma",
        text: "Affordable pricing and great service quality. Highly recommended.",
      },
    ].map((item, i) => (
      <div
        key={i}
        className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-lg transition-all duration-300"
      >
        <p className="text-gray-600 text-sm mb-4">
          “{item.text}”
        </p>
        <h4 className="font-semibold text-gray-800">
          {item.name}
        </h4>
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