import React from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-end justify-center pb-16 sm:pb-24 lg:pb-28">
      {/* Background Video Section */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 p-3 sm:p-4 z-0"
      >
        <div className="w-full h-full overflow-hidden rounded-[20px] sm:rounded-[40px] relative">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source
              src="https://floka.casethemes.net/wp-content/uploads/2025/06/home-1-video.mp4"
              type="video/mp4"
            />
          </video>
          {/* Overlays */}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent lg:hidden" />
          <div className="hidden lg:block absolute inset-0 bg-black/20 z-10" />
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
          {/* Left Text: Title */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="select-none"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-[80px] sm:text-[120px] md:text-[160px] lg:text-[200px] xl:text-[260px] text-white font-medium leading-[0.75] tracking-[-0.06em]"
            >
              Floka
            </motion.h1>
            <motion.h2
              variants={fadeInUp}
              className="text-[32px] text-end sm:text-[50px] md:text-[70px] lg:text-[90px] font-light text-white/30 md:-mt-2 lg:-mt-6 ml-2"
            >
              Studio
            </motion.h2>
          </motion.div>

          {/* Right Side: Card & Description */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="w-full lg:w-[420px] flex flex-col gap-8"
          >
            {/* Info Card */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[24px] p-3 flex gap-4 shadow-2xl items-center"
            >
              <div className="overflow-hidden rounded-[18px] w-[120px] h-[120px] flex-shrink-0">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  src="https://floka.casethemes.net/wp-content/uploads/2025/06/home-1-img-slide-300x300.jpg"
                  alt="Almond D. Nelsi"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">
                    Head of Idea
                  </p>
                  <h3 className="text-xl font-bold text-black tracking-tight">
                    Almond D. Nelsi
                  </h3>
                </div>

                <motion.button
                  whileHover="hover"
                  className="flex items-center gap-3 group"
                >
                  <motion.div
                    variants={{ hover: { rotate: 90 } }}
                    className="bg-black p-2 rounded-full text-white"
                  >
                    <Plus size={16} />
                  </motion.div>
                  <span className="text-[11px] font-bold uppercase tracking-tighter text-black">
                    Let's Talk
                  </span>
                </motion.button>
              </div>
            </motion.div>

            {/* Sub-text Description */}
            <motion.div variants={fadeInUp} className="space-y-2">
              <p className="text-white text-lg md:text-xl font-medium leading-tight">
                No cookie-cutter websites. No fluff.
              </p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Just real tools and smart strategies to grow your business and
                elevate your brand.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
