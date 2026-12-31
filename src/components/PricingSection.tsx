"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECT_DATA, type BhkOption } from "@/data/project";

gsap.registerPlugin(ScrollTrigger);

interface PricingSectionProps {
  onSelectForEnquiry: (bhk: BhkOption) => void;
}

export default function PricingSection({ onSelectForEnquiry }: PricingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-pricing-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="brochure-section flex items-center justify-center bg-ivory py-14 sm:py-16 lg:py-12 px-5 sm:px-8 lg:px-0"
    >
      <div
        data-pricing-reveal
        className="w-full lg:w-[85%] max-w-[1200px] mx-auto rounded-[24px] overflow-hidden border-0 shadow-none p-7 sm:p-10 lg:p-12 xl:p-[56px]"
        style={{
          background:
            "linear-gradient(135deg, #492718 0%, #381D11 50%, #2B150C 100%)",
        }}
      >
        {/* Main Heading — single line on desktop */}
        <h2
          className="italic font-semibold leading-[1.08] tracking-[-0.02em] text-[34px] sm:text-[42px] lg:text-[48px] text-[#F9F2E8] lg:whitespace-nowrap"
          style={{
            fontFamily: 'var(--font-playfair), "Playfair Display", serif',
          }}
        >
          What a Crown home costs
        </h2>

        {/* Two equal-width pricing columns (48px gap on desktop) */}
        <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {PROJECT_DATA.pricing.cards.map((card) => (
            <div
              key={card.type}
              data-pricing-reveal
              className="flex flex-col border-t border-[#D9AB52] pt-5"
            >
              <p className="font-sans text-[14px] font-semibold text-pure-white">
                {card.fromLabel}
              </p>
              <p className="mt-1.5 font-serif-display text-[38px] sm:text-[44px] lg:text-[48px] leading-none font-semibold text-[#F1CC79]">
                {card.price}
              </p>
              <p className="mt-2 font-sans text-[14px] font-normal text-[#E5D7C8]">
                {card.builtUp}
              </p>

              <dl className="mt-5 border-t border-[rgba(244,237,226,0.15)] divide-y divide-[rgba(244,237,226,0.15)]">
                {card.details.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-3 font-sans text-[14px]"
                  >
                    <dt className="font-normal text-[#F9F2E8]/90">{row.label}</dt>
                    <dd
                      className={
                        row.pending
                          ? "rounded bg-[#E5AA24] px-2.5 py-0.5 text-xs font-semibold text-[#291A12] whitespace-nowrap"
                          : "font-semibold text-[#F9F2E8] whitespace-nowrap"
                      }
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Bottom-left primary button + compact disclaimer */}
        <div
          data-pricing-reveal
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <a
            href="#site-visit"
            onClick={() => onSelectForEnquiry("2 BHK")}
            className="inline-flex h-[44px] w-fit items-center justify-center rounded-full bg-[#E5AA24] hover:bg-[#D9AB52] px-7 font-sans text-[14px] font-semibold text-[#291A12] transition-colors duration-300"
          >
            {PROJECT_DATA.pricing.ctaLabel}
          </a>

          <p className="font-sans text-xs text-[#D8C9BC]/80 sm:text-right leading-relaxed max-w-[440px]">
            *Indicative starting prices. Items marked &ldquo;To confirm&rdquo; are
            awaiting final confirmation from Cinco India.
          </p>
        </div>
      </div>
    </section>
  );
}
