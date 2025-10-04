import React, { useEffect, useState } from "react";

const images = [
  "/public/2024-12-15-10-13-de23faa6fead7deef93b5973ae193323.jpg",
  "/public/2025-03-12-16-16-b41688fcb8ac3df55c13eb5c82b62083.jpg",
  "/public/2025-03-12-16-25-15c95fd3ae0d740427f19c779208b30b.jpg",
  "/public/access_to_finance_for_farmers-d6253a167cbc4eed847a8ae5f2516fa4944edd0a995bfb3a63cdfcaa27176316.webp",
];

const Banner: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="w-full overflow-hidden relative h-[400px] object-cover">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Slide ${idx + 1}`}
            className="w-full h-[400px] flex-shrink-0 object-cover"
          />
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full ${
              currentIndex === idx ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
