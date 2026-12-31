"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECT_DATA } from "@/data/project";

gsap.registerPlugin(ScrollTrigger);

export default function AmenitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [featuredAmenity, ...secondaryAmenities] = PROJECT_DATA.amenities.featured;

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-amenity-reveal]", {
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
      id="amenities"
      ref={sectionRef}
      className="amenities-section"
    >
      <div className="amenities-container">
        {/* Heading left + supporting description right */}
        <div data-amenity-reveal className="amenities-header">
          <h2 className="section-heading section-heading--light whitespace-pre-line">
            {PROJECT_DATA.amenities.heading}
          </h2>

          <p className="max-w-[380px] text-sm leading-relaxed text-ivory/75 sm:pb-1 sm:text-[15px]">
            {PROJECT_DATA.amenities.subtitle}
          </p>
        </div>

        {/* Static 1 + 2 Architectural Amenity Gallery */}
        <div className="amenities-gallery">
          {/* Top row: Full-width Gym image */}
          <figure
            data-amenity-reveal
            className="amenities-image-wrapper amenities-image-wrapper--featured"
          >
            <Image
              src={featuredAmenity.image}
              alt={`Artist's impression — ${featuredAmenity.label}`}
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
                  "linear-gradient(180deg, rgba(16,10,7,0) 58%, rgba(16,10,7,0.72) 100%)",
              }}
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-4 left-5 font-serif-display text-xl italic font-medium leading-none text-pure-white sm:bottom-5 sm:left-6 sm:text-[26px]">
              {featuredAmenity.label}
            </figcaption>
          </figure>

          {/* Bottom row: Two equal-width images — Coworking lounge & Indoor games */}
          <div className="amenities-bottom-row">
            {secondaryAmenities.map((amenity) => (
              <figure
                key={amenity.id}
                data-amenity-reveal
                className="amenities-image-wrapper amenities-image-wrapper--secondary"
              >
                <Image
                  src={amenity.image}
                  alt={`Artist's impression — ${amenity.label}`}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 640px) 100vw, (max-width: 1360px) 50vw, 626px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(16,10,7,0) 54%, rgba(16,10,7,0.74) 100%)",
                  }}
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-4 left-5 font-serif-display text-xl italic font-medium leading-none text-pure-white sm:bottom-5 sm:left-6 sm:text-[24px]">
                  {amenity.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p data-amenity-reveal className="amenities-disclaimer text-xs text-ivory/50">
          {PROJECT_DATA.amenities.disclaimer}
        </p>

        {/* Four-column, two-row plain amenities list with subtle dividers */}
        <ul data-amenity-reveal className="amenities-list" aria-label="Confirmed amenities">
          {PROJECT_DATA.amenities.confirmedList.map((item) => (
            <li key={item.label} className="amenities-list-item">
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
