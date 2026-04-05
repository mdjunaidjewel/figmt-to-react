import React, { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "What is artificial intelligence (AI)?",
    answer: null,
  },
  {
    id: 2,
    question: "How does AI improve business efficiency?",
    answer: {
      text: "Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.",
      image:
        "https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img6-480x308.webp",
    },
  },
  {
    id: 3,
    question: "How long does AI implementation take?",
    answer: null,
  },
  {
    id: 4,
    question: "What industries can benefit from AI?",
    answer: null,
  },
  {
    id: 5,
    question: "What are the costs of AI solutions?",
    answer: null,
  },
];

export default function FunFacts() {
  const [openId, setOpenId] = useState(2);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <section className=" bg-[#f3f3f3] font-sans px-3 py-20 flex flex-col items-center">
      <div className=" w-full">
        {/* Top Section Header */}
        <div className="mb-12 border-b border-gray-200 pb-2">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-gray-600 uppercase">
            FAQ & GET ANSWER
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-16 ">
          {/* LEFT COLUMN */}
          <div className="md:w-1/4 flex flex-col justify-end">
            <div className="pt-10">
              <p className="text-[20px] text-gray-600 leading-relaxed mb-6">
                Don't found anything yet. Feel free to ask anything.{" "}
                <a
                  href="#"
                  className="underline underline-offset-4 font-bold text-black"
                >
                  Let's Talk
                </a>
              </p>
              <div className="rounded-[20px] overflow-hidden w-full aspect-[4/5] shadow-sm">
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img15-800x800.jpg"
                  alt="Professional"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="md:w-3/4">
            <h2 className="text-[48px] font-normal leading-[1.05] text-black mb-10 tracking-tight">
              Have more questions?
              <br />
              We've answers.
            </h2>

            <div className="space-y-2">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`transition-all duration-300 rounded-xl overflow-hidden ${
                      isOpen ? "bg-white shadow-sm" : "bg-transparent"
                    }`}
                  >
                    <button
                      onClick={() => toggle(faq.id)}
                      className="w-full bg-white flex items-center justify-between p-6 text-left"
                    >
                      <span className="text-[17px] font-medium text-gray-900">
                        {faq.question}
                      </span>
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black flex items-center justify-center text-white">
                        {isOpen ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M20 12H4"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-8 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex flex-col md:flex-row gap-6 items-start relative">
                          <img
                            src={
                              faq.answer?.image ||
                              "https://via.placeholder.com/480x308"
                            }
                            alt="Answer visual"
                            className="w-full md:w-56 h-36 object-cover rounded-xl"
                          />
                          <div className="flex-1">
                            <p className="text-[14px] text-gray-500 leading-relaxed mb-6 max-w-md">
                              {faq.answer?.text ||
                                "Explore our comprehensive solutions designed to scale your business through innovative AI implementation and strategy."}
                            </p>
                            <button className="flex items-center gap-3 text-[11px] font-bold tracking-widest uppercase">
                              <span className="w-7 h-7 rounded-full bg-black flex items-center justify-center">
                                <svg
                                  className="w-3 h-3 text-white"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={3}
                                    d="M12 4v16m8-8H4"
                                  />
                                </svg>
                              </span>
                              Get in Touch
                            </button>
                          </div>

                          {/* Floating indicator dot from the screenshot */}
                          <div className="absolute -bottom-4 right-1/2 md:right-[45%] w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm">
                            <div className="w-1.5 h-1.5 bg-black rounded-full" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Tick Visual */}
        <div className="mt-24 flex items-center justify-center gap-4 opacity-30">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="w-px bg-black"
              style={{ height: i % 5 === 0 ? "16px" : "8px" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
