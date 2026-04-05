import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaBehance,
  FaArrowUp,
} from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";
import { motion } from "framer-motion";

export default function Footer() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const fadeInDelay = (delay) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay } },
  });

  return (
    <footer className=" text-white px-3 pt-10 pb-5 font-sans selection:bg-white selection:text-black">
      <motion.div
        className="mx-auto bg-black p-5 rounded-[20px]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        {/* --- TOP SECTION: GIANT CTA --- */}
        <motion.div
          className="flex flex-col items-center mb-20 relative"
          variants={fadeInUp}
        >
          <h2 className="text-7xl md:text-[140px] font-medium leading-[0.9] tracking-tighter text-center">
            Let’s <br />
            <span className="text-[#333333]">talk now</span>
          </h2>

          {/* Circular Spinning "Get In Touch" */}
          <motion.div
            className="mt-[-20px] relative w-34 h-34 flex items-center justify-center cursor-pointer group"
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute inset-0 animate-[spin_10s_linear_infinite] group-hover:pause">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full fill-gray-400 text-[10px] uppercase tracking-widest"
              >
                <path
                  id="textPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text>
                  <textPath xlinkHref="#textPath">
                    Get In Touch • Get In Touch •{" "}
                  </textPath>
                </text>
              </svg>
            </div>
            <MdArrowOutward className="text-3xl transition-transform group-hover:scale-125" />
          </motion.div>
        </motion.div>

        {/* --- MIDDLE SECTION: GRID LAYOUT --- */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start"
          variants={fadeInUp}
        >
          {/* Left: Brand Image Card */}
          <motion.div
            className="md:col-span-4 relative group"
            variants={fadeInDelay(0.1)}
          >
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#1a1a1a]">
              <img
                src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-645x500.jpg"
                alt="Team"
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition duration-700"
              />
              {/* Floating Logo Box */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-6 py-4 rounded-sm shadow-2xl">
                  <span className="text-black font-black text-5xl">F</span>
                </div>
              </div>
            </div>
            {/* Outline Text Background */}
            <h3 className="text-[120px] font-bold text-white/5 absolute -bottom-15 -left-4 pointer-events-none">
              Floka
            </h3>
          </motion.div>

          {/* Center: Navigation Links */}
          <motion.div
            className="md:col-span-3 flex flex-col space-y-3"
            variants={fadeInDelay(0.2)}
          >
            {["About Us", "Journal", "Faq", "Get In Touch", "Careers"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link}`}
                  className="text-2xl font-medium hover:text-gray-400 transition-colors w-fit"
                >
                  {link}
                </a>
              ),
            )}
          </motion.div>

          {/* Right: Info & Socials */}
          <motion.div
            className="md:col-span-5 space-y-10"
            variants={fadeInDelay(0.3)}
          >
            <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
              At <span className="text-white font-bold">Floka</span>, we believe
              furniture should be more than just functional—it should tell your
              story. With a focus on timeless design.
            </p>

            <div className="space-y-2 text-xl font-medium">
              <p className="hover:underline cursor-pointer">
                info@floka-design.com
              </p>
              <p className="text-gray-300">+123 (456 789 00)</p>
              <p className="text-white text-base">12/A, Booston Tower, NYC</p>
            </div>

            {/* Social Icons with Borders */}
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaBehance].map(
                (Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{
                      scale: 1.2,
                      backgroundColor: "#fff",
                      color: "#000",
                    }}
                    className="p-4 border border-gray-500 rounded-full transition-all duration-300 flex items-center justify-center"
                  >
                    <Icon size={18} />
                  </motion.a>
                ),
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* --- BOTTOM SECTION --- */}
        <motion.div
          className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500"
          variants={fadeInDelay(0.4)}
        >
          <div className="flex items-center gap-2 bg-[#141414] px-4 py-2 rounded-full border border-white/5 cursor-pointer hover:border-green-500 transition-colors">
            <span className="text-green-500 text-xs">●</span>
            <p>
              Buy on <span className="text-white font-bold italic">envato</span>
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.15 }}
            className="fixed bottom-6 right-6 bg-white text-black p-4 rounded-full shadow-xl transition-transform z-50"
          >
            <FaArrowUp size={16} />
          </motion.button>
        </motion.div>
      </motion.div>

      <p className="text-[#666666] text-center mt-6 text-lg">
        Copyright © 2025 <span className="text-black">Case-Themes</span>
      </p>
    </footer>
  );
}
