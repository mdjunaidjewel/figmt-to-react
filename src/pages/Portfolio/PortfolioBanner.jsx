import React from "react";

const PortfolioBanner = () => {
  const project = {
    id: 1,
    image:
      "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img3-1320x600.webp",
    logo: "LOGOIPSUM",
    title: "ALDAN BRANDING",
    year: "2025",
    tags: "BRANDING, UX", // Added tags here
    showArrow: true,
  };

  return (
    <section className="bg-[#f7f7f7] px-4 py-5 font-sans">
      <div className=" mx-auto">
        <div className="group cursor-pointer">
          {/* Main Image Container - Wide Aspect Ratio */}
          <div className="relative aspect-[21/9] md:aspect-[2.2/1] overflow-hidden rounded-xl bg-gray-100">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />

            {/* Top Overlay: Logo and Arrow (Shows on Hover) */}
            <div className="absolute top-8 left-8 right-8 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-[-10px] group-hover:translate-y-0">
              <div className="flex items-center gap-2 text-white">
                {/* Minimalist Logo Icon */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="drop-shadow-lg"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                <span className="text-xl font-bold tracking-tighter drop-shadow-lg uppercase">
                  {project.logo}
                </span>
              </div>

              {project.showArrow && (
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black shadow-2xl transition-transform duration-300 group-hover:rotate-45">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              )}
            </div>

            {/* Bottom Left Overlay: Tags (Shows on Hover) */}
            <div className="absolute bottom-8 left-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-[10px] group-hover:translate-y-0">
              <span className="text-[11px] font-bold text-white tracking-[0.2em] uppercase drop-shadow-md">
                {project.tags}
              </span>
            </div>
          </div>

          {/* Bottom Footer Info - Matching Screenshot Spacing */}
          <div className="mt-6 bg-white rounded-xl p-5  border-t border-gray-100 flex justify-between items-center">
            <h3 className="text-[12px] font-medium text-[#111] tracking-wider uppercase">
              {project.title}
            </h3>
            <span className="text-[12px] font-medium text-gray-400">
              {project.year}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioBanner;
