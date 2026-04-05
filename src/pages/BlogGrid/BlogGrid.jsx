import React from "react";
import { motion } from "framer-motion";

const BlogGrid = () => {
  const posts = [
    {
      id: 1,
      category: "WEB3",
      date: "NOV 07, 2025",
      title: "Seamless user interfaces, crafted with intent.",
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/11/home-9-blog-img3-800x800.webp",
      reverse: false, // Text on top
    },
    {
      id: 2,
      category: "WEB3",
      date: "NOV 07, 2025",
      title: "Creative web platforms, designed for growth.",
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/11/home-9-blog-img2-800x800.webp",
      reverse: true, // Image on top
    },
    {
      id: 3,
      category: "WEB3",
      date: "NOV 07, 2025",
      title: "Immersive virtual journeys, built with precision",
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/11/home-9-blog-img1-800x800.webp",
      reverse: false, // Text on top
    },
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
    <section className="bg-[#f2f2f2] py-3 px-3 font-sans">
      <div className="mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
            Insights
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mt-2 text-gray-900">
            Company blog & updates
          </h2>
        </motion.div>

        {/* Grid Container */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {posts.map((post) => (
            <motion.div
              key={post.id}
              className="flex flex-col gap-4"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {post.reverse ? (
                <>
                  {/* Image Top Layout */}
                  <div className="rounded-[20px] overflow-hidden aspect-[4/5]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-white p-4 rounded-[20px] border border-gray-100 flex flex-col justify-center min-h-[150px]">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-bold">{post.category}</span>
                      <span className="text-xs text-gray-400">{post.date}</span>
                    </div>
                    <h3 className="text-xl font-medium leading-snug text-gray-900">
                      {post.title}
                    </h3>
                  </div>
                </>
              ) : (
                <>
                  {/* Text Top Layout */}
                  <div className="bg-[#0f0f0f] p-4 rounded-[20px] flex flex-col justify-center min-h-[150px]">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-bold text-white">
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-500">{post.date}</span>
                    </div>
                    <h3 className="text-xl font-medium leading-snug text-white">
                      {post.title}
                    </h3>
                  </div>
                  <div className="rounded-[20px] overflow-hidden aspect-[4/5]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogGrid;
