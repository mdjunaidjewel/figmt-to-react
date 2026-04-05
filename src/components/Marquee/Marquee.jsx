import React from "react";

const Marquee = () => {
  const text = "See how our team combines creativity, technology and strategy";

  return (
    <div className="relative flex w-full items-center overflow-hidden py-12">
      {/* CSS Animation & Custom Spacing */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-60%); }
          }
          .animate-marquee-infinite {
            display: flex;
            width: max-content;
            animation: marquee 35s linear infinite;
          }
          .word-container {
            display: flex;
            gap: 1.25rem; 
          }
        `}
      </style>

      {/* Left & Right Fade Overlays - কমানো হয়েছে */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-white via-white/95 to-transparent"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-white via-white/95 to-transparent"></div>

      {/* Marquee Body */}
      <div className="animate-marquee-infinite">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="flex items-center px-6 text-[90px] tracking-tighter text-[#B0B0B0]"
          >
            <div className="word-container">
              {text.split(" ").map((word, index) => (
                <span
                  key={index}
                  className={word.toLowerCase() === "team" ? "text-black" : ""}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
