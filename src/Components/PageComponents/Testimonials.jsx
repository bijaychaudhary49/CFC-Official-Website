import { useEffect, useRef, useState } from "react";
import { FaQuoteRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    author: "Sunil Paudyal",
  },
  {
    id: 2,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    author: "Bijay Chaudhary",
  },
  {
    id: 3,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    author: "Arun Sama",
  },
  {
    id: 4,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    author: "Ashish G.M",
  },
];

const CARD_WIDTH = 340;
const GAP = 20;
const SLIDE_DURATION = 600;
const AUTO_DELAY = 4000;

export default function Testimonial() {
  const trackRef = useRef(null);

  // Determine visible slides based on screen width
  const getVisible = () => {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1025) return 2;
    return 3;
  };

  const [visible, setVisible] = useState(getVisible);
  const SLIDE_SIZE = CARD_WIDTH + GAP;

  useEffect(() => {
    const onResize = () => setVisible(getVisible());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Clone slides for infinite effect
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(visible);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setSlides([
      ...testimonials.slice(-visible),
      ...testimonials,
      ...testimonials.slice(0, visible),
    ]);
    setIndex(visible);
  }, [visible]);

  /* Auto slide */
  useEffect(() => {
    const interval = setInterval(next, AUTO_DELAY);
    return () => clearInterval(interval);
  }, [visible]);

  /* Infinite reset */
  useEffect(() => {
    if (!animating) return;
    const timer = setTimeout(() => {
      setAnimating(false);
      if (index >= testimonials.length + visible) {
        trackRef.current.style.transition = "none";
        setIndex(visible);
      }
      if (index <= visible - 1) {
        trackRef.current.style.transition = "none";
        setIndex(testimonials.length + visible - 1);
      }
    }, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [index, animating, visible]);

  const next = () => {
    if (animating) return;
    setAnimating(true);
    trackRef.current.style.transition = "transform 0.6s ease";
    setIndex((i) => i + 1);
  };

  const prev = () => {
    if (animating) return;
    setAnimating(true);
    trackRef.current.style.transition = "transform 0.6s ease";
    setIndex((i) => i - 1);
  };

  // Dots now represent each testimonial individually
  const totalDots = testimonials.length;
  const activeDot =
    (index - visible + testimonials.length) % testimonials.length;

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 relative">
      {/* Label */}
      <div className="max-w-2xl mb-14">
        <div className="flex gap-2 items-center group cursor-pointer">
          <div className="w-10 h-0.5 bg-primary transition-all duration-300" />
          <h4 className="uppercase text-base font-medium tracking-wider">
            What our well-wishers say
          </h4>
        </div>

        {/* Heading */}
        <h2 className="md:text-4xl text-3xl font-bold text-primary py-4">
          Voices of students and professionals shaping our story
        </h2>
        <p className="text-gray-600 max-w-3xl">
          Hear from the talented individuals whose ideas, feedback, and
          experiences drive innovation and growth across our community.
        </p>
      </div>
      {/* Carousel viewport */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 px-4.5 py-2 rounded-full bg-primary text-white cursor-pointer hover:bg-primary/70 border-4 border-primary"
        >
          ‹
        </button>

        {/* Right Arrow */}
        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 px-4.5 py-2 rounded-full bg-primary text-white cursor-pointer hover:bg-primary/70 border-4 border-primary"
        >
          ›
        </button>

        <div
          className="overflow-hidden mx-auto"
          style={{ width: visible * SLIDE_SIZE - GAP }}
        >
          <div
            ref={trackRef}
            className="flex"
            style={{
              gap: GAP,
              width: slides.length * SLIDE_SIZE,
              transform: `translateX(-${index * SLIDE_SIZE}px)`,
            }}
          >
            {slides.map((item, i) => (
              <div
                key={i}
                className="shrink-0 border rounded-lg p-6 text-center flex flex-col justify-between bg-white"
                style={{ width: CARD_WIDTH, minHeight: 260 }}
              >
                <FaQuoteRight className="text-3xl mx-auto mb-4 text-primary" />
                <p className="text-base leading-relaxed">{item.text}</p>
                <div className="w-20 border my-4 mx-auto" />
                <p className="font-semibold">{item.author}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: totalDots }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (animating) return;
                setAnimating(true);
                trackRef.current.style.transition = "transform 0.6s ease";
                setIndex(visible + i);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === activeDot ? "bg-primary scale-125" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
