import React, { useState, useEffect } from "react";
import { Grid } from "lucide-react"; // রাইট সাইড আইকনের জন্য

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // স্ক্রল করলে শ্যাডো বা ব্যাকগ্রাউন্ড চেঞ্জ করার জন্য
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-3" : "bg-white py-5"
      }`}
    >
      <div className="mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* 1. Logo Section */}
        <div className="flex items-center">
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="w-[90px]">
              <img
                className="w-full h-full"
                src="https://floka.casethemes.net/wp-content/uploads/2025/05/Logo.png"
                alt="Logo"
              />
            </span>
          </div>
        </div>

        {/* 2. Navigation Links (Center) */}
        <div className="hidden md:flex items-center space-x-[120px]">
          {["Home", "Pages", "Portfolio", "Blog"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[16px] font-medium text-[#0a0a0a] hover:text-gray-600 transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        {/* 3. Right Section (Email & Menu Icon) */}
        <div className="flex items-center gap-6">
          <a
            href="mailto:info@floka.com"
            className="hidden lg:block text-[16px] font-medium text-[#0a0a0a] hover:text-gray-600 border-r border-gray-300 pr-6"
          >
            info@floka.com
          </a>

          <button className="p-2 hover:bg-gray-100 rounded-full transition-all">
            <Grid className="w-6 h-6 text-black" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
