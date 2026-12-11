import elana from "../assets/elana.svg"
import { useState, useRef } from "react";

const people = [
  {
    name: "Elena Vargas",
    role: "Owner of 'Sunshine Meadow Farm', Zone 7b",
    text: "FlowerChat's AI Plant Doctor saved my entire lavender crop from a fungal infection I couldn't identify. I uploaded a photo, and within minutes, I had a diagnosis and a step-by-step organic treatment plan. It's like having a master gardener in my pocket 24/7. This platform has already paid for itself ten times over.",
  },
  {
    name: "Marcus Chen",
    role: "Owner, Bloom & Co. Florists",
    text: "I manage 3 flower shops and FlowerChat has cut my waste by 40%. The demand forecasting is scary accurate. I now order exactly what I need, when I need it. No more throwing away dead stock every Monday morning.",
  },
  {
    name: "Amara Okafor",
    role: "Home Gardener, Lagos",
    text: "As a beginner, I killed every rose I touched. Now my garden is thriving. The daily care reminders and disease detection are a game changer. I just take a picture and FlowerChat tells me exactly what to do.",
  },
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const next = () => setIndex((prev) => (prev + 1) % people.length);
  const prev = () => setIndex((prev) => (prev - 1 + people.length) % people.length);

  // --- SWIPE LOGIC ---
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) next(); // swiped left -> next
    if (diff < -50) prev(); // swiped right -> prev
  };

  return (
    <section className="bg-white w-full overflow-x-hidden py-10 px-4 sm:px-6">
      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center max-w-6xl mx-auto">
        Trusted by Floral Professionals Worldwide
      </h2>

      <div className="flex items-center gap-2 sm:gap-4 max-w-2xl w-full mx-auto mt-8">
        <button onClick={prev} className="shrink-0 w-10 h-10 rounded-full bg-[#eef6f1] flex items-center justify-center text-gray-700 text-lg">
          ←
        </button>

        {/* SWIPE AREA */}
        <div
          className="overflow-hidden w-full touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {people.map((p, i) => (
              <div key={i} className="w-full shrink-0 px-1">
                <div className="flex flex-col justify-between bg-[#eef6f1] rounded-2xl p-6 sm:p-8 min-h-280px">
                  <p className="text-sm sm:text-base leading-6 text-gray-700">{p.text}</p>
                  <div className="flex items-center gap-3 mt-8">
                    <img src={elana} alt={p.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-600">{p.role}</p>
                      <p className="text-xs text-orange-400 mt-1">⭐⭐⭐⭐⭐</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={next} className="shrink-0 w-10 h-10 rounded-full bg-[#1a8a3a] flex items-center justify-center text-white text-lg">
          →
        </button>
      </div>

      {/* DOTS - 1 for each person */}
      <div className="flex justify-center gap-2 mt-6">
        {people.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-[#1a8a3a]" : "w-2 bg-gray-300"}`}
          />
        ))}
      </div>
    </section>
  );
}