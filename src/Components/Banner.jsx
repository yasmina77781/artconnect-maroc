import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "/morocco1.jpg", title: "Zellij of Fes" },
  { src: "/morocco2.jpg", title: "Medina of Marrakech" },
  { src: "/morocco3.jpg", title: "Atlas Mountains" },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // ✅ Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[600px] flex items-center justify-between px-12">
      {/* Background blurred */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-md opacity-60"
        style={{ backgroundImage: `url(${images[current].src})` }}
      />

      {/* Content */}
      <div className="relative z-10 flex w-full h-full items-center justify-between">
        {/* LEFT SIDE */}
        <div className="flex flex-col max-w-xl text-left">
          <h1 className="text-5xl font-['Abril_Fatface'] text-white mb-4">
            Discover Morocco’s <br /> Soul Through Art
          </h1>
          <p className="text-2xl font-['Meddon'] text-yellow-200 mb-6">
            Where tradition meets the digital world
          </p>

          <div className="flex gap-4">
            <button className="bg-yellow-400 text-black font-['Abril_Fatface'] px-6 py-3 rounded-2xl shadow-lg">
              Publish Your Artwork
            </button>
            <button className="bg-yellow-400/30 backdrop-blur-md text-black font-['Abril_Fatface'] px-6 py-3 rounded-2xl shadow-lg">
              Explore by region
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - CAROUSEL */}
        <div className="relative w-[450px] h-[400px]">
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center rounded-2xl shadow-lg transition-all duration-700 ease-in-out ${
                index === current
                  ? "opacity-100 scale-100 z-20"
                  : "opacity-40 scale-90 z-10 blur-sm translate-x-16"
              }`}
              style={{ backgroundImage: `url(${img.src})` }}
            >
              {/* Title + controls */}
              {index === current && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-between items-center bg-black/40 text-white px-4 py-2 rounded-xl">
                  <span className="font-semibold">{img.title}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={prevSlide}
                      className="bg-white/20 p-1 rounded-full hover:bg-white/40"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="bg-white/20 p-1 rounded-full hover:bg-white/40"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
