import React, { useState, useEffect, useCallback } from "react";
import Banner from "../Components/UI/Banner";

const galleryImages = [
  {
    id: 1,
    category: "Workshops",
    src: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?auto=format&fit=crop&w=800&q=80",
    title: "Tech Workshop",
  },
  {
    id: 2,
    category: "Events",
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    title: "Codefest 2024",
  },
  {
    id: 3,
    category: "Community",
    src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
    title: "Youth Meetup",
  },
  {
    id: 4,
    category: "Workshops",
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    title: "Design Sprint",
  },
  {
    id: 5,
    category: "Events",
    src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80",
    title: "National Conference",
  },
  {
    id: 6,
    category: "Community",
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    title: "Rural Outreach",
  },
];

const categories = ["All", "Workshops", "Events", "Community"];

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(null);

  const filteredImages =
    filter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  // Function to move to next image
  const nextImage = useCallback(
    (e) => {
      e?.stopPropagation();
      setCurrentIndex((prev) =>
        prev + 1 === filteredImages.length ? 0 : prev + 1
      );
    },
    [filteredImages.length]
  );

  // Function to move to previous image
  const prevImage = useCallback(
    (e) => {
      e?.stopPropagation();
      setCurrentIndex((prev) =>
        prev === 0 ? filteredImages.length - 1 : prev - 1
      );
    },
    [filteredImages.length]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (currentIndex === null) return;
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "Escape") setCurrentIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, nextImage, prevImage]);

  const selectedImg =
    currentIndex !== null ? filteredImages[currentIndex] : null;

  return (
    <div className="bg-white min-h-screen pb-20">
      <Banner />

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setCurrentIndex(null);
              }}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                filter === cat
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pinterest Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setCurrentIndex(index)}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold border border-white/30">
                  View Fullscreen
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-1">
                  {image.category}
                </span>
                <h3 className="text-white text-lg font-bold">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Lightbox Slider */}
      {selectedImg && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-300"
          onClick={() => setCurrentIndex(null)}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white text-4xl cursor-pointer hover:text-blue-400 z-[110]"
            onClick={() => setCurrentIndex(null)}
          >
            ×
          </button>

          {/* Navigation Buttons */}
          <button
            className="absolute left-4 md:left-10 w-12 h-12 flex items-center cursor-pointer justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-[110]"
            onClick={prevImage}
          >
            <span className="text-2xl">←</span>
          </button>

          <button
            className="absolute right-4 md:right-10 w-12 h-12 flex items-center cursor-pointer justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-[110]"
            onClick={nextImage}
          >
            <span className="text-2xl">→</span>
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImg.src}
              alt={selectedImg.title}
              className="max-h-[75vh] w-auto object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300"
            />

            <div className="mt-8 text-center text-white">
              <p className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-2">
                {selectedImg.category}
              </p>
              <h3 className="text-2xl font-bold mb-2">{selectedImg.title}</h3>
              <p className="text-white/40 text-sm font-medium">
                {currentIndex + 1} of {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
