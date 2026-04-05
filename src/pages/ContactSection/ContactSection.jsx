import React from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="bg-[#f5f5f5] py-10 px-3">
      <motion.div
        className="max-w-7xl mx-auto bg-[#0c0c0c] rounded-[20px] px-10 py-20 flex flex-col lg:flex-row gap-14 items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        {/* Left Side: Text Content */}
        <motion.div
          className="lg:w-1/2 text-white"
          variants={fadeInUp}
          transition={{ delay: 0.1 }}
        >
          <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase">
            Get in touch
          </span>
          <h2 className="text-4xl md:text-5xl font-medium leading-[1.1] mt-6 mb-16">
            Tell us about your project — whether it's a website, SEO, or
            marketing.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                <span className="text-[14px] font-bold tracking-widest uppercase text-white">
                  Talk to us
                </span>
              </div>
              <p className="text-zinc-400 text-md leading-relaxed">
                Work and general inquiries
                <br />
                <span className="text-zinc-400 text-lg font-medium">
                  +123 456 789 00
                </span>
              </p>
            </div>

            {/* Address Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                <span className="text-[14px] font-bold tracking-widest uppercase text-white">
                  Post Address
                </span>
              </div>
              <p className="text-zinc-400 text-md leading-relaxed">
                541 Melville Ave, Palo Alto, CA
                <br />
                94301, United States
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Contact Form Card */}
        <motion.div
          className="lg:w-1/2 w-full"
          variants={fadeInUp}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-white rounded-[20px] p-6 text-black">
            <h3 className="text-xl font-medium mb-8">
              Have a project in mind?
            </h3>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="YOUR NAME"
                  className="w-full bg-zinc-50 border-none rounded-xl p-4 text-[10px] font-bold tracking-widest placeholder:text-zinc-300 focus:ring-2 focus:ring-black focus:ring-offset-1 transition-all duration-300 outline-none"
                />
                <input
                  type="email"
                  placeholder="BUSINESS EMAIL"
                  className="w-full bg-zinc-50 border-none rounded-xl p-4 text-[10px] font-bold tracking-widest placeholder:text-zinc-300 focus:ring-2 focus:ring-black focus:ring-offset-1 transition-all duration-300 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-zinc-400 uppercase tracking-tighter">
                    Budget
                  </label>
                  <select className="w-full bg-zinc-50 border-none rounded-xl p-4 text-[10px] font-bold text-zinc-500 outline-none appearance-none cursor-pointer">
                    <option>$1000 - $5000</option>
                    <option>$5000 - $10000</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-zinc-400 uppercase tracking-tighter">
                    Service
                  </label>
                  <select className="w-full bg-zinc-50 border-none rounded-xl p-4 text-[10px] font-bold text-zinc-500 outline-none appearance-none cursor-pointer">
                    <option>CONSULTANCY</option>
                    <option>WEB DEVELOPMENT</option>
                  </select>
                </div>
              </div>

              <textarea
                placeholder="MESSAGE"
                rows="4"
                className="w-full bg-zinc-50 border-none rounded-xl p-4 text-[10px] font-bold tracking-widest placeholder:text-zinc-300 focus:ring-2 focus:ring-black focus:ring-offset-1 transition-all duration-300 outline-none resize-none"
              ></textarea>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 group mt-4 transition-transform duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white transition-transform duration-300"
                >
                  <Plus size={20} />
                </motion.div>
                <span className="font-bold text-[10px] tracking-[0.2em] uppercase text-black">
                  Let's Talk
                </span>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
