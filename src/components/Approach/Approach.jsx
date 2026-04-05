import React from "react";
import { motion } from "framer-motion";

const Approach = () => {
  return (
    <section className="w-full bg-[#f8f8f8] py-6 px-2 ">
      <div className="mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left Side: Logo & Short Text */}
          <motion.div
            className="w-full lg:w-1/4 flex flex-col items-start gap-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Circular Logo Identity */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              {/* Rotating Circular Text */}
              <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    id="circlePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="transparent"
                  />
                  <text className="text-[7.5px] uppercase tracking-[0.2em] fill-gray-400 font-medium">
                    <textPath xlinkHref="#circlePath">
                      Luxury • Playful • Sound • Future • Success •
                    </textPath>
                  </text>
                </svg>
              </div>
              {/* Center Icon/Logo */}
              <div className="bg-black w-10 h-10 flex items-center justify-center z-10">
                <span className="text-white font-black text-xl italic">F</span>
              </div>
            </div>

            {/* Bottom Left Small Text */}
            <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-[280px]">
              We design every project with long-term success in mind.
            </p>
          </motion.div>

          {/* Right Side: Big Bold Heading */}
          <motion.div
            className="w-full lg:w-3/5"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          >
            <h2 className="text-[30px] sm:text-[45px]  text-black leading-[1.1] tracking-tight text-left">
              Our approach is{" "}
              <span className="inline-block">straightforward—</span>
              <br className="hidden lg:block" />
              prioritizing functionality, speed,
              <br className="hidden lg:block" />
              and clarity for solutions.
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
