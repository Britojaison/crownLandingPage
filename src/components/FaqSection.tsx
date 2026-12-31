"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(PROJECT_DATA.faq.items[0].id);

  return (
    <section
      id="faq"
      className="bg-ivory py-14 sm:py-16 lg:py-20 border-t border-champagne-gold/25"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left: Preserved italic serif heading */}
          <div className="lg:col-span-4 lg:pt-2">
            <h2 className="section-heading whitespace-pre-line">
              {PROJECT_DATA.faq.heading}
            </h2>
          </div>

          {/* Right: Minimal luxury accordion */}
          <div className="lg:col-span-8 border-t border-champagne-gold/35 divide-y divide-champagne-gold/30">
            {PROJECT_DATA.faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`transition-colors duration-[250ms] ${
                    isOpen ? "bg-beige/45" : "bg-transparent"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-6 px-4 sm:px-5 py-5 text-left group"
                  >
                    <span className="font-sans text-[18px] font-semibold leading-snug text-espresso group-hover:text-champagne-gold transition-colors duration-200">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={20}
                      strokeWidth={1.75}
                      className={`shrink-0 text-[#32180D] transition-transform duration-[250ms] ease-out ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 sm:px-5 pb-5 pr-14 sm:pr-16 text-[15px] leading-relaxed text-espresso/80">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
