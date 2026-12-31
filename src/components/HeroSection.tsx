"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { PROJECT_DATA, type BhkOption } from "@/data/project";
import EnquiryForm from "./EnquiryForm";

interface HeroSectionProps {
  selectedBhk: BhkOption;
  onBhkChange: (bhk: BhkOption) => void;
}

export default function HeroSection({ selectedBhk, onBhkChange }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-reveal]", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }, heroRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="top" ref={heroRef} className="hero-section">
      {/* Pure text-free campaign image — zero overlays, zero gradients, zero filters */}
      <div className="hero-image-frame flex items-start">
        <Image
          src={PROJECT_DATA.hero.image}
          alt={PROJECT_DATA.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[20%_8%] lg:object-[left_12%]"
        />

        {/* Crisp HTML hero typography resting cleanly in the blank upper-right wall area */}
        <div className="relative z-10 hidden w-full lg:block lg:pt-[10.5svh] lg:pl-[64%] lg:pr-8 xl:pr-14">
          <div className="max-w-[490px]">
            <h1
              data-hero-reveal
              className="italic font-semibold text-[#32180D] text-[clamp(2.5rem,4.1vw,4.1rem)] leading-[1.03] tracking-[-0.02em]"
              style={{
                fontFamily: 'var(--font-playfair), "Playfair Display", serif',
              }}
            >
              A Kingdom
              <br />
              Called Home.
            </h1>

            <p
              data-hero-reveal
              className="mt-2 font-serif-display text-[19px] xl:text-[21px] tracking-[0.22em] text-[#32180D] uppercase font-medium"
            >
              {PROJECT_DATA.brand.projectName}
            </p>

            <div
              data-hero-reveal
              className="mt-2 mb-2.5 h-[2px] w-full max-w-[400px] bg-royal-gold"
              aria-hidden="true"
            />

            <p
              data-hero-reveal
              className="text-[15px] xl:text-[16px] text-[#32180D]/90 font-normal"
            >
              {PROJECT_DATA.hero.subtitle}
            </p>

            <div data-hero-reveal className="mt-3">
              <p className="text-xs xl:text-sm text-[#32180D]/75">
                {PROJECT_DATA.hero.startingLabel}
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-3">
                <span className="font-serif-display text-[clamp(2.15rem,3.4vw,3rem)] leading-none text-[#32180D] font-medium">
                  {PROJECT_DATA.hero.startingPrice}
                </span>
                <span className="inline-flex items-center rounded-full bg-espresso px-3.5 py-1 text-xs xl:text-sm font-medium text-ivory tracking-wide">
                  {PROJECT_DATA.hero.offerBadge}
                </span>
              </div>
              <p className="mt-1.5 text-xs xl:text-sm text-[#32180D]/85">
                {PROJECT_DATA.hero.startingRate}{" "}
                <a
                  href="#pricing"
                  className="ml-2 underline underline-offset-4 hover:text-champagne-gold transition-colors"
                >
                  *See price details
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile hero typography directly below the clean 16:9 image */}
      <div className="px-5 pt-5 pb-9 lg:hidden">
        <h2
          className="italic font-semibold text-[#32180D] text-[38px] sm:text-[46px] leading-[1.05] tracking-[-0.02em]"
          style={{
            fontFamily: 'var(--font-playfair), "Playfair Display", serif',
          }}
        >
          A Kingdom
          <br />
          Called Home.
        </h2>
        <p className="mt-2.5 font-serif-display text-lg tracking-[0.2em] text-[#32180D] uppercase font-medium">
          {PROJECT_DATA.brand.projectName}
        </p>
        <div className="my-2.5 h-[2px] w-48 bg-royal-gold" aria-hidden="true" />
        <p className="text-[15px] text-[#32180D]/90">{PROJECT_DATA.hero.subtitle}</p>
        <div className="mt-3.5 flex flex-wrap items-center gap-3">
          <span className="font-serif-display text-[38px] leading-none text-[#32180D] font-medium">
            {PROJECT_DATA.hero.startingPrice}
          </span>
          <span className="inline-flex items-center rounded-full bg-espresso px-3.5 py-1 text-xs font-medium text-ivory">
            {PROJECT_DATA.hero.offerBadge}
          </span>
        </div>
        <p className="mt-2 text-xs text-[#32180D]/80">
          {PROJECT_DATA.hero.startingRate}{" "}
          <a href="#pricing" className="ml-1.5 underline underline-offset-4">
            *See price details
          </a>
        </p>
      </div>

      {/* Overlapping horizontal enquiry form — 85% width, -50px overlap on desktop */}
      <div className="hero-enquiry-form">
        <div data-hero-reveal>
          <EnquiryForm
            variant="horizontal"
            source="hero-form"
            submitLabel="Book my site visit"
            selectedBhk={selectedBhk}
            onBhkChange={onBhkChange}
          />
        </div>
      </div>
    </section>
  );
}
