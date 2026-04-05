import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react"; // আইকনের জন্য Lucide React

const VideoReelSection = () => {
  return (
    <section className="w-full px-3 py-4">
      <div className="max-w-7xl mx-auto">
        {/* Background Wrapper */}
        <div
          className="relative w-full h-[500px] md:h-[650px] rounded-[20px] overflow-hidden bg-cover bg-center shadow-2xl group cursor-pointer"
          style={{
            backgroundImage: `url('https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img11.webp')`,
          }}
        >
          {/* Overlay for depth (Optional but recommended) */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500"></div>

          {/* Play Reel Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute bottom-10 left-10"
          >
            <button className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
              {/* Play Icon Circle */}
              <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white">
                <Play size={18} fill="currentColor" />
              </div>

              {/* Button Text */}
              <span className="text-[10px] font-black tracking-[0.2em] uppercase text-black pr-2">
                Play Reel
              </span>
            </button>
          </motion.div>

          {/* Subtle Border Glow on Hover */}
          <div className="absolute inset-0 border-[1px] border-white/20 rounded-[40px] pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default VideoReelSection;
