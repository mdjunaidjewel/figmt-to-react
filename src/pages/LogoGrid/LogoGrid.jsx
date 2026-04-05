import React from "react";

const LogoGrid = () => {
  const logos = [
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon8.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon9.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon10.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon11.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon12.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon14.svg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon10.svg", // Placeholder for 7th
  ];

  return (
    <div className="w-full max-w-7xl mx-auto py-2 px-3">
      {/* Main Grid Container */}
      <div className="grid grid-cols-2 md:grid-cols-4 border border-zinc-100 rounded-[20px] overflow-hidden bg-white">
        {/* Render First 7 Logos */}
        {logos.map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center p-5 border-b border-r border-zinc-100 hover:bg-zinc-50 transition-colors duration-300 min-h-[180px]"
          >
            <img
              src={logo}
              alt={`Partner logo ${index + 1}`}
              className="max-h-12 w-auto grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all"
            />
          </div>
        ))}

        {/* 8th Box: Custom Text (Next can be you) */}
        <div className="flex flex-col items-center justify-center p-12 border-b border-zinc-100 bg-white">
          <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase mb-2">
            Next can be you.
          </p>
          <button className="text-sm font-bold border-b border-black pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-all uppercase italic">
            Let's Talk
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoGrid;
