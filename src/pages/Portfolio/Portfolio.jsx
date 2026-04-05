import React from "react";
import { motion } from "framer-motion";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img5-655x450.webp",
      logo: "Logoipsum",
      title: "ALDAN BRANDING",
      year: "2025",
      tags: "BRANDING, UX",
      showArrow: true,
    },
    {
      id: 2,
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/05/home3-accordion1-655x450.jpg",
      logo: "LOGOIPSUM",
      title: "ALDAN BRANDING",
      year: "2025",
      tags: "BRANDING, MODULE, PRODUCT, UX, WEBSITE",
      showArrow: true,
    },
  ];

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  return (
    <section className="bg-[#f5f5f5] pt-20 pb-2 px-4">
      <div className=" mx-auto">
        {/* Top Header */}
        <div className="mb-14">
          <p className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase mb-2">
            PORTFOLIO
          </p>
          <hr className="border-t border-gray-300 mb-4 w-full" />
          <h1 className="text-3xl ml-10 md:ml-52 lg:ml-[450px] md:text-4xl lg:text-5xl font-normal tracking-tight text-[#111] leading-[1.1]">
            Strategy to build powerful
            <br /> digital solutions.
          </h1>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="group cursor-pointer"
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
            >
              {/* Image Container */}
              <div className="relative aspect-[1.45/1] overflow-hidden rounded-xl bg-gray-100">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  initial={{ scale: 1.05 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />

                {/* Top Overlay: Logo and Action Button */}
                <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                  <div className="flex items-center gap-2 text-white">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="drop-shadow-md"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path
                        d="M12 8v8M8 12h8"
                        strokeOpacity="0.5"
                        strokeWidth="1"
                      />
                    </svg>
                    <span className="text-lg font-bold tracking-tight drop-shadow-md uppercase">
                      {project.logo}
                    </span>
                  </div>

                  {project.showArrow && (
                    <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-black transition-transform duration-300 group-hover:rotate-45 shadow-sm">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Bottom Overlay: Tags */}
                {project.tags && (
                  <div className="absolute bottom-6 left-6">
                    <span className="text-[10px] font-bold text-white tracking-widest drop-shadow-md uppercase">
                      {project.tags}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Footer Info */}
              <div className="mt-4 p-5 font-normal rounded-xl bg-[#ffffff] border-t border-gray-100 flex justify-between items-center">
                <h3 className="text-[12px] font-medium text-[#111] tracking-wide uppercase">
                  {project.title}
                </h3>
                <span className="text-[12px] font-medium text-gray-400">
                  {project.year}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
