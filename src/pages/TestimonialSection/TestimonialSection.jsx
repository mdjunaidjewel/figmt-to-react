import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const TestimonialSection = () => {
  const avatars = [
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-highlight1.jpg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-highlight2.jpg",
    "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-highlight3.jpg",
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  return (
    <section className="bg-[#f7f7f7] py-10 px-3 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Top Header Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.span
            className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase mb-6 md:mb-0"
            variants={fadeInUp}
          >
            User Feedbacks
          </motion.span>
          <motion.h2
            className="text-4xl font-medium leading-[1.1] text-zinc-900 max-w-3xl flex flex-wrap items-center gap-x-3"
            variants={fadeInUp}
          >
            Accelerating growth, and unlocking new potential.
            <div className="flex -space-x-2 inline-flex items-center">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  alt="user"
                />
              ))}
            </div>
            Let's build your brand—together.
          </motion.h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {/* Left Column */}
          <motion.div
            className="flex flex-col gap-1"
            variants={staggerContainer}
          >
            <motion.div
              className="bg-white p-6 rounded-[20px] border-b border-zinc-50"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-bold text-sm text-zinc-900">
                Nicolas K. Ellington
              </h4>
              <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider mt-1">
                IT Specialist
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-10 rounded-[20px] shadow-sm"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#ff8a00" color="#ff8a00" />
                ))}
              </div>
              <p className="text-zinc-600 text-lg font-semibold leading-relaxed mb-10 italic">
                " As we continued to use their tool and found more use cases,
                our feature requests quickly found their way into their backlog.
                "
              </p>
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
                " Great Design Solutions "
              </span>
            </motion.div>
          </motion.div>

          {/* Middle Column */}
          <motion.div
            className="flex flex-col gap-1"
            variants={staggerContainer}
          >
            <motion.div
              className="bg-white p-10 rounded-[20px] shadow-sm"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#ff8a00" color="#ff8a00" />
                ))}
              </div>
              <p className="text-zinc-600 text-lg font-semibold leading-relaxed mb-10 italic">
                " As we continued to use their tool and found more use cases,
                our feature requests quickly found their way into their backlog.
                "
              </p>
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
                " Great Design Solutions "
              </span>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-[20px] border-t border-zinc-50"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-bold text-sm text-zinc-900">
                Julian T. Beaumont
              </h4>
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mt-1">
                IT Specialist
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            className="flex flex-col gap-1"
            variants={staggerContainer}
          >
            <motion.div
              className="bg-white p-6 rounded-[20px] border-b border-zinc-50"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-bold text-sm text-zinc-900">
                Felipe D. Hawthorne
              </h4>
              <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider mt-1">
                IT Specialist
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-10 rounded-[20px] shadow-sm"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#ff8a00" color="#ff8a00" />
                ))}
              </div>
              <p className="text-zinc-600 text-lg font-semibold leading-relaxed mb-10 italic">
                " As we continued to use their tool and found more use cases,
                our feature requests quickly found their way into their backlog.
                "
              </p>
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
                " Great Design Solutions "
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
