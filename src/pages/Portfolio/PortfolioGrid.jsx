import React from "react";

const PortfolioGrid = () => {
  const projects = [
    {
      id: 1,
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img2-655x450.webp",
      logo: "Logoipsum",
      title: "ALDAN BRANDING",
      year: "2025",
      tags: "BRANDING, UX",
      showArrow: true,
    },
    {
      id: 2,
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img1-655x450.webp",
      logo: "Logoipsum",
      title: "ALDAN BRANDING",
      year: "2025",
      tags: "BRANDING, MODULE, PRODUCT, UX, WEBSITE",
      showArrow: true,
    },
  ];

    return (
    <section className="bg-[#f5f5f5] py-5 px-3 font-sans">
      <div className=" mx-auto">
        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-12">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              {/* Image Container with Hover Effects */}
              <div className="relative aspect-[1.45/1] overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlays (Visible on Hover) */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex justify-between items-start">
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
                      </svg>
                      <span className="text-lg font-bold tracking-tighter uppercase drop-shadow-md">
                        {project.logo}
                      </span>
                    </div>

                    {project.showArrow && (
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black shadow-lg transition-transform duration-300 group-hover:rotate-45">
                        <svg
                          width="18"
                          height="18"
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

                  <div>
                    <span className="text-[10px] font-bold text-white tracking-[0.2em] uppercase drop-shadow-md">
                      {project.tags}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer - Screenshot 000000000022222222222.png */}
              <div className="mt-5 bg-white font-normal rounded-xl p-5 border-t border-gray-100 flex justify-between items-center shadow-sm">
                <h3 className="text-[12px] font-semibold text-[#111] tracking-wide uppercase">
                  {project.title}
                </h3>
                <span className="text-[12px] font-medium text-gray-400">
                  {project.year}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* More Works Button - Screenshothhhhhhhhhh.png */}
        <div className="flex justify-center items-center my-10">
          <button className="flex items-center gap-4 group">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-90">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </div>
            <span className="text-[12px] font-semibold tracking-[0.1em] text-black uppercase">
              More Works
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
export default PortfolioGrid;
