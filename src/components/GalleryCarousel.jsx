import { useState } from "react";

const images = [
  "/images/Carousel1.jpg",
  "/images/Carousel2.jpg",
  "/images/Carousel3.jpg",
  "/images/Carousel4.jpg",
  "/images/Carousel5.jpg",
  "/images/Carousel6.jpg",
  "/images/Carousel7.jpg",
];

export default function GalleryCarousel() {
  const [current, setCurrent] = useState(0);

  function prevSlide() {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function nextSlide() {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  return (
    <section className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-3xl tracking-[0.2em]">FEATURED PROPERTIES</h2>
        </div>

        {/* CAROUSEL */}
        <div className="relative overflow-hidden">
          {/* IMAGE */}
          <div className="w-full h-[420px] md:h-[520px] overflow-hidden">
            <img
              src={images[current]}
              alt={`Property ${current + 1}`}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>

          {/* PREV */}
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white text-4xl opacity-70 hover:opacity-100 transition"
            aria-label="Previous slide"
          >
            ‹
          </button>

          {/* NEXT */}
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white text-4xl opacity-70 hover:opacity-100 transition"
            aria-label="Next slide"
          >
            ›
          </button>
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-3 mt-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                current === index ? "bg-black" : "bg-black/30 hover:bg-black/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
