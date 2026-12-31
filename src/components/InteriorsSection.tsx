"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECT_DATA } from "@/data/project";

gsap.registerPlugin(ScrollTrigger);

export default function InteriorsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [featuredItem, ...secondaryItems] = PROJECT_DATA.interiors.items;

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-interior-reveal]", {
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
      id="interiors"
      ref={sectionRef}
      className="interiors-section"
    >
      <div className="interiors-container">
        {/* Heading left + supporting description right */}
        <div
          data-interior-reveal
          className="interiors-header"
        >
          <h2 className="section-heading whitespace-pre-line">
            {PROJECT_DATA.interiors.heading}
          </h2>

          <p className="max-w-[380px] text-sm leading-relaxed text-espresso/75 sm:pb-1 sm:text-[15px]">
            {PROJECT_DATA.interiors.subtitle}
          </p>
        </div>

        {/* 1 + 3 Static Architectural Gallery */}
        <div className="interiors-gallery">
          {/* Large full-width Living and dining image */}
          <figure
            data-interior-reveal
            className="interiors-image-wrapper interiors-image-wrapper--featured"
          >
            <Image
              src={featuredItem.image}
              alt={`Artist's impression — ${featuredItem.label}`}
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 1024px) 100vw, 1264px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,12,8,0) 58%, rgba(20,12,8,0.68) 100%)",
              }}
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-4 left-5 font-serif-display text-xl italic font-medium leading-none text-pure-white sm:bottom-5 sm:left-6 sm:text-[26px]">
              {featuredItem.label}
            </figcaption>
          </figure>

          {/* 3 equal-width images: Kitchen, Bedroom, Master bedroom */}
          <div className="interiors-bottom-row">
            {secondaryItems.map((item) => (
              <figure
                key={item.id}
                data-interior-reveal
                className="interiors-image-wrapper interiors-image-wrapper--secondary"
              >
                <Image
                  src={item.image}
                  alt={`Artist's impression — ${item.label}`}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 640px) 100vw, (max-width: 1360px) 33vw, 412px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(20,12,8,0) 54%, rgba(20,12,8,0.72) 100%)",
                  }}
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-4 left-4 font-serif-display text-xl italic font-medium leading-none text-pure-white sm:bottom-4 sm:left-5 sm:text-[23px]">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p data-interior-reveal className="interiors-disclaimer text-xs text-espresso/55">
          {PROJECT_DATA.interiors.disclaimer}
        </p>
      </div>
    </section>
  );
}
