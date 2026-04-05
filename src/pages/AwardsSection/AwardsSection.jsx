import React from "react";
import { motion } from "framer-motion";

const AwardsSection = () => {
  const awards = [
    { title: "BEST DESIGNER AWARDS", company: "AWWWARDS", year: "2025" },
    { title: "PEAKY UI DESIGNER", company: "GOOGLE", year: "2024" },
    { title: "GREAT IN UX", company: "APPLE", year: "2023" },
    { title: "BEST WEBSITE PICK", company: "MICROSOFT", year: "2022" },
    { title: "NELSON UI & UX DESIGNER", company: "SAMSUNG", year: "2021" },
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section className="bg-[#f8f8f8] py-10 px-3 font-sans">
      <motion.div
        className="mx-auto flex flex-col lg:flex-row gap-12 items-start"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Left Side: Image & Tag */}
        <motion.div className="lg:w-1/4" variants={fadeInUp}>
          <div className="relative group">
            <img
              src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img12-600x600.jpg"
              alt="Team Expertise"
              className="w-full aspect-square object-cover rounded-[20px] shadow-lg"
            />
            <div className="mt-8">
              <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase border-b border-zinc-300 pb-1 cursor-pointer hover:text-black hover:border-black transition-all">
                Get Rewards
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content & Awards List */}
        <motion.div
          className="lg:w-3/4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
        >
          {/* Circular Badge/Icon at Top */}
          <motion.div className="mb-4 opacity-20" variants={fadeInUp}>
            <img
              src="https://floka.casethemes.net/wp-content/uploads/2025/05/home-1-icon8.svg"
              alt="award icon"
              className="w-20 h-20 grayscale"
            />
          </motion.div>

          <motion.h2
            className="text-5xl font-medium leading-[1.1] text-zinc-900 mb-10 max-w-3xl"
            variants={fadeInUp}
          >
            Driven by passion and grounded in expertise, our team turns bold
            ideas into reality, leading the way in creative innovation.
          </motion.h2>

          {/* Awards List Table */}
          <div className="w-full">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                className="group flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-t border-zinc-200 hover:bg-white px-4 transition-all duration-300 rounded-lg cursor-pointer"
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-full md:w-1/2">
                  <h4 className="text-[11px] font-bold tracking-[0.15em] text-zinc-900 uppercase">
                    {award.title}
                  </h4>
                </div>
                <div className="w-full md:w-1/3 mt-2 md:mt-0">
                  <p className="text-[10px] font-bold tracking-widest text-zinc-400 group-hover:text-zinc-600 transition-colors uppercase">
                    {award.company}
                  </p>
                </div>
                <div className="w-full md:w-auto mt-2 md:mt-0">
                  <span className="text-[11px] font-medium text-zinc-400 group-hover:text-black">
                    {award.year}
                  </span>
                </div>
              </motion.div>
            ))}
            {/* Last border */}
            <div className="border-t border-zinc-200 w-full"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AwardsSection;
