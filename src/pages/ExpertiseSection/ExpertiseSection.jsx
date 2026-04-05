import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const services = [
  {
    title: "User Interface & Experience Design",
    description:
      "Creating intuitive and beautiful digital interfaces that put users first.",
    tags: ["UI", "UX", "PROTOTYPING"],
  },
  {
    title: "Web Development",
    description:
      "From brand strategy to immersive digital experiences, we offer end-to-end creative solutions...",
    tags: ["BRANDING", "MODULE", "PRODUCT", "UX"],
    image:
      "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img1-300x250.webp",
  },
  {
    title: "Search Engine Optimization",
    description:
      "Driving organic traffic and visibility through technical and content-led SEO strategies.",
    tags: ["SEO", "RANKING", "CONTENT"],
  },
  {
    title: "Low-Code Development",
    description:
      "Rapidly deploying powerful websites using Wix, Webflow, and other modern platforms.",
    tags: ["WEBFLOW", "WIX", "NO-CODE"],
  },
];

const testimonials = [
  {
    name: "Jane",
    text: "Great in UI/UX",
    img: "https://i.pravatar.cc/100?u=1",
  },
  {
    name: "Sarah",
    text: "Best design communicator",
    img: "https://i.pravatar.cc/100?u=2",
  },
  {
    name: "Michael",
    text: "10/10 well recommended",
    img: "https://i.pravatar.cc/100?u=3",
  },
  {
    name: "David",
    text: "Super speed delivery",
    img: "https://i.pravatar.cc/100?u=4",
  },
];

const ExpertiseSection = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <div className="p-3">
      <div className="min-h-screen rounded-2xl bg-black text-white py-10 font-sans overflow-x-hidden">
        <div className=" p-5 mx-auto">
          {/* Header Section */}
          <header className="mb-24 text-center">
            <h1 className="text-7xl md:text-[120px] font-medium tracking-tight leading-none">
              Company
            </h1>
            <h2 className="text-7xl md:text-[120px] font-medium tracking-tight leading-none text-zinc-800 mt-[-20px]">
              expertise
            </h2>
          </header>

          {/* Accordion List */}
          <div className="border-t border-zinc-900">
            {services.map((service, index) => (
              <div key={index} className="border-b border-zinc-900">
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="w-full flex items-center py-10 text-left group transition-all"
                >
                  <div className="sm:mr-20 flex-shrink-0">
                    <div
                      className={`rounded-full p-2.5 transition-colors ${activeIndex === index ? "bg-zinc-800" : "bg-zinc-900 group-hover:bg-zinc-800"}`}
                    >
                      {activeIndex === index ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </div>
                  </div>
                  <h3 className={`text-2xl font-normal tracking-tight`}>
                    {service.title}
                  </h3>
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-2 flex flex-col md:flex-row items-start md:items-center">
                        <div className="md:w-3/5 sm:pl-16 pr-8">
                          <p className="text-zinc-400 pl-14 text-lg md:text-xl max-w-md mb-10 leading-relaxed font-light">
                            {service.description}
                          </p>
                          <div className="grid grid-cols-2 gap-2 pl-14 w-fit">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-5 py-2 bg-zinc-900/50 rounded-full text-[10px] font-bold tracking-[0.2em] border border-zinc-800 uppercase italic text-center"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        {service.image && (
                          <div className=" hidden md:block md:w-2/5 mt-10 md:mt-0 md:flex justify-center md:justify-end pr-4">
                            <motion.img
                              initial={{ scale: 0.8 }}
                              animate={{ scale: 1 }}
                              src={service.image}
                              className="w-full max-w-[320px] h-auto object-contain mix-blend-lighten"
                            />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-11 pl-16 mb-10">
            <button className="flex sm:pl-14 items-center gap-5 group">
              <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Plus size={20} />
              </div>
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase">
                Hire us today
              </span>
            </button>
          </div>
        </div>

        {/* INFINITE MARQUEE SECTION */}
        <div className="relative flex overflow-x-hidden border-t border-zinc-900 pt-12 pb-12 bg-black">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: ["0%", "-30%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
          >
            {/* Duplicate the array to create the seamless loop */}
            {[
              ...testimonials,
              ...testimonials,
              ...testimonials,
              ...testimonials,
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 mx-12">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-zinc-800 grayscale hover:grayscale-0 transition-all">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-white font-semibold text-xl tracking-tight">
                  “ {item.text} ”
                </span>
              </div>
            ))}
          </motion.div>

          {/* Gradient Fades for the sides */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
        </div>
      </div>
    </div>
  );
};

export default ExpertiseSection;
