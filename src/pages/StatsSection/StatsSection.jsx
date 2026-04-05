import React from 'react';
import { Star, Plus } from 'lucide-react';

const StatsSection = () => {
  return (
    <section className="bg-[#f5f5f5] py-10 px-3 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* Left Side: Large Image Block */}
        <div className="lg:w-1/3">
          <div
            className="w-full h-[600px] rounded-[40px] bg-cover bg-center"
            style={{
              backgroundImage: `url('https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img6-500x600.webp')`,
            }}
          >
            {/* Image content (if any) */}
          </div>
        </div>

        {/* Right Side: Content & Bento Grid */}
        <div className="lg:w-2/3 flex flex-col">
          <div className="mb-10">
            <span className="text-sm font-bold tracking-widest text-zinc-600 uppercase">
              Fun Facts
            </span>
            <h2 className="text-4xl md:text-5xl font-medium leading-[1.1] mt-3 text-zinc-900 max-w-2xl">
              Consistently delivering impactful results through a perfect blend
              of design and functionality.
            </h2>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            {/* Left Column (Column 1) */}
            <div className="flex flex-col gap-4">
              {/* Box 1: Projects Count (White card with 2k+ on the right) */}
              <div className="bg-white border border-zinc-100 p-4 rounded-[20px] flex items-center justify-between h-32">
                <p className="text-zinc-500 text-sm font-medium max-w-[120px]">
                  Successful projects completed
                </p>
                <h3 className="text-5xl font-semibold">
                  2k<span className="text-zinc-300 ml-1">+</span>
                </h3>
              </div>

              {/* Box 2: Dark Project Card (Black card with tilted images) */}
              <div className="bg-[#0c0c0c] text-white p-4 rounded-[20px] flex flex-col justify-between h-[450px]">
                <div className="flex justify-center -space-x-6 mt-4">
                  <div className="w-24 h-32 rounded-2xl bg-zinc-800 border-2 border-zinc-900 rotate-[-12deg] overflow-hidden shadow-2xl">
                    <img
                      src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img6-500x600.webp"
                      alt="work"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-24 h-32 rounded-2xl bg-zinc-800 border-2 border-zinc-900 z-10 overflow-hidden shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=400"
                      alt="work"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-24 h-32 rounded-2xl bg-zinc-800 border-2 border-zinc-900 rotate-[12deg] overflow-hidden shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400"
                      alt="work"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-zinc-500 text-lg p-3 leading-snug">
                    More than 2k+ projects completed — each crafted to deliver
                    real-world results for ambitious brands.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (Column 2) */}
            <div className="flex flex-col gap-4">
              {/* Rating Card */}
              <div className="bg-white border border-zinc-100 p-5 rounded-[20px] flex-grow flex flex-col justify-between min-h-[400px]">
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="#ff8a00" color="#ff8a00" />
                    ))}
                  </div>
                  <h3 className="text-6xl font-semibold mb-2 tracking-tighter">
                    4.9/5
                  </h3>
                  <div className="w-full h-[1px] bg-zinc-100 mb-2"></div>
                  <p className="text-zinc-500 leading-relaxed text-xl">
                    We offer end-to-end creative solutions that make brands
                    unforgettable.
                  </p>
                </div>
                <button className="flex items-center gap-4 mt-4 group">
                  <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110">
                    <Plus size={24} />
                  </div>
                  <span className="font-bold text-xs tracking-widest uppercase text-zinc-900">
                    Hire Us Now
                  </span>
                </button>
              </div>

              {/* Global Base Card (Image Background) */}
              <div className="relative overflow-hidden rounded-[20px] h-44 shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600')`,
                  }}
                >
                  <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="relative h-full p-4 flex items-center justify-between text-white">
                  <p className="text-lg font-semibold leading-tight max-w-[150px]">
                    Worldwide base around the world
                  </p>
                  <h3 className="text-6xl font-bold">5+</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer text from screenshot */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-zinc-100 flex justify-between items-center text-[10px] uppercase tracking-widest font-bold text-zinc-600">
        <div>Happy Users</div>
        <div>©2025 Case-Themes™ Studio</div>
      </div>
    </section>
  );
};

export default StatsSection;