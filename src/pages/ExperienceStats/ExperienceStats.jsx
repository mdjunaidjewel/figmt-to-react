import React from "react";
import { motion } from "framer-motion";

const ExperienceStats = () => {
  return (
    <div className="bg-[#f5f5f5] p-4 flex justify-center items-center font-sans text-[#1a1a1a]">
      {/* Main Grid Container */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[300px_1fr_300px] gap-2">
        {/* Left Card */}
        <motion.div
          className="order-1 bg-white rounded-[20px] p-5 flex flex-col justify-between shadow-sm border border-gray-100"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div>
            <div>
              <div className="flex items-baseline">
                <h1 className="text-[120px] leading-[0.8] tracking-tighter text-black">
                  25
                </h1>
                <span className="text-[100px] font-light text-gray-200 ml-2">
                  +
                </span>
              </div>
              <p className="text-gray-400 mt-[-25px] text-lg font-normal">
                Years of experience
              </p>
            </div>

            <div className="w-full h-[1px] bg-gray-100 my-5"></div>

            <p className="text-gray-500 leading-[1.4] text-[18px] font-normal">
              Explore how we transform ideas into extraordinary digital
              experiences.
            </p>
          </div>

          <div className="flex-grow flex flex-col justify-end">
            <div className="flex flex-col gap-3">
              <div className="flex -space-x-3">
                {[
                  "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-counter-img1.webp",
                  "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-counter-img2.webp",
                  "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-counter-img3.webp",
                  "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-counter-img4.webp",
                ].map((url, i) => (
                  <img
                    key={i}
                    className="w-12 h-12 rounded-full border-white object-cover shadow-sm"
                    src={url}
                    alt="User"
                  />
                ))}
              </div>

              <span className="text-[20px] font-medium text-[#1a1a1a] tracking-tight">
                1200+ happy users review
              </span>
            </div>
          </div>
        </motion.div>

        {/* Center Card */}
        <motion.div
          className="order-3 md:col-span-2 lg:order-2 lg:col-span-1 relative bg-[#0a0a0a] rounded-[20px] overflow-hidden shadow-2xl group border border-white/5"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        >
          <img
            src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-author-img1.webp"
            alt="Author"
            className="absolute inset-0 w-full h-full object-contain object-[top_10%_left_10%] scale-110"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

          <div className="relative h-full flex flex-col justify-between p-5 z-20">
            <div className="flex flex-col items-end">
              <div className="w-20 h-20">
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon1.svg"
                  alt="Award Icon"
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
              <div className="w-20 h-20">
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon2.svg"
                  alt="Award Icon"
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
            </div>

            <div>
              <blockquote className="text-[26px] text-white leading-[1.2] tracking-tight max-w-lg">
                “ At Floka, we merge strategy, creativity, and technology to
                shape brands that people love. ”
              </blockquote>

              <div className="flex items-center gap-3 mt-4">
                <span className="text-white text-md">Merizo H. Yelso</span>
                <span className="text-gray-400 font-semibold text-[12px] tracking-[0.2em] uppercase">
                  /CEO
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          className="order-2 md:order-2 lg:order-3 flex flex-col justify-between gap-3"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
        >
          {/* Social Links Card */}
          <div className="bg-white rounded-[20px] p-5 shadow-sm border border-gray-100 ">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 font-semibold">
              Follow us
            </p>
            <h3 className="text-2xl mb-8">For check updates</h3>
            <div className="flex flex-wrap gap-2">
              {["DRIBBBLE", "BEHANCE", "LINKEDIN", "X", "XING"].map(
                (platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="px-4 py-2 border border-gray-100 rounded-full text-[10px] font-bold tracking-wider hover:bg-black hover:text-white transition-all duration-300"
                  >
                    {platform}
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Impressions Card */}
          <div className="p-5 bg-white rounded-[20px] shadow-sm border border-gray-50">
            <h2 className="text-gray-400 text-md mb-10">Impressions</h2>
            <div className="flex flex-col gap-3">
              <div className="w-full flex justify-between items-center px-5 py-3.5 bg-gray-100 rounded-xl text-zinc-900 font-semibold">
                <span>Solutions</span>
                <span className="text-gray-400 font-normal">100%</span>
              </div>
              <div className="w-[90%] -mt-4 flex justify-between items-center px-5 py-3.5 bg-black rounded-xl text-white font-semibold shadow-lg">
                <span>UI/UX</span>
                <span>90%</span>
              </div>
              <div className="w-[72%] -mt-5 flex justify-between items-center px-5 py-3.5 bg-white rounded-xl text-zinc-900 font-semibold border border-gray-100 shadow-md">
                <span>Explore</span>
                <span className="text-gray-400 font-normal">72%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ExperienceStats;
