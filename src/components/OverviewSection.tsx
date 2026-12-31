"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Laptop, Route, MapPin, Plane } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Laptop, Route, MapPin, Plane];

export default function OverviewSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-overview-reveal]", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        gsap.to("[data-overview-parallax]", {
          y: -24,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="brochure-section flex items-center bg-ivory py-20 sm:py-24 lg:py-28 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Editorial heading + description + highlights */}
          <div className="lg:col-span-5">
            <h2
              data-overview-reveal
              className="section-heading whitespace-pre-line"
            >
              {PROJECT_DATA.overview.heading}
            </h2>

            <p
              data-overview-reveal
              className="mt-5 text-[15px] sm:text-base leading-relaxed text-espresso/80 max-w-[460px]"
            >
              {PROJECT_DATA.overview.description}
            </p>

            <ul
              data-overview-reveal
              className="mt-8 border-t border-champagne-gold/30 divide-y divide-champagne-gold/25"
            >
              {PROJECT_DATA.overview.highlights.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <li
                    key={item.value + item.label}
                    className="flex items-center gap-4 py-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-champagne-gold/35 text-champagne-gold">
                      <Icon className="h-4 w-4 stroke-[1.6]" />
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-serif-display text-2xl sm:text-[26px] font-medium text-champagne-gold leading-none">
                        {item.value}
                      </span>
                      <span className="text-sm sm:text-[15px] text-espresso/85">
                        {item.label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right column: Large architectural image + secondary overlapping balcony image */}
          <div className="lg:col-span-7 relative pb-12 sm:pb-16 lg:pb-10 lg:pl-8">
            <div
              data-overview-reveal
              className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden border border-beige bg-beige/40"
            >
              <Image
                src={PROJECT_DATA.overview.primaryImage}
                alt={PROJECT_DATA.overview.primaryImageAlt}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </div>

            {/* Secondary overlapping balcony image */}
            <div
              data-overview-parallax
              className="absolute -bottom-2 right-4 sm:right-8 lg:-left-2 lg:right-auto lg:-bottom-8 w-[44%] max-w-[260px] aspect-[4/4.2] border-[6px] border-ivory bg-ivory shadow-[0_14px_40px_rgba(41,26,18,0.16)] overflow-hidden will-change-transform"
            >
              <Image
                src={PROJECT_DATA.overview.secondaryImage}
                alt={PROJECT_DATA.overview.secondaryImageAlt}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 44vw, 260px"
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-xs text-espresso/55 lg:text-right">
              Artist&apos;s impression
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
