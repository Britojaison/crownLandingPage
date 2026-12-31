"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap, HeartPulse, MapPin, ExternalLink } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS = {
  work: Briefcase,
  school: GraduationCap,
  health: HeartPulse,
} as const;

export default function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-location-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
      id="location"
      ref={sectionRef}
      className="brochure-section flex items-center bg-[#EFE8DC] py-20 sm:py-24 lg:py-24 border-t border-beige"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div data-location-reveal className="mb-10 lg:mb-12">
          <h2 className="section-heading whitespace-pre-line">
            {PROJECT_DATA.location.heading}
          </h2>
        </div>

        {/* Split Layout: Map left, Nearby landmarks right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 items-stretch">
          {/* Left: Google Maps embed */}
          <div
            data-location-reveal
            className="lg:col-span-6 flex flex-col border border-beige bg-pure-white overflow-hidden"
          >
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] w-full bg-beige/40">
              <iframe
                title="Cinco Crown location map — Kalapatti, Coimbatore"
                src={PROJECT_DATA.location.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-beige bg-ivory px-5 py-4">
              <div className="flex items-start gap-2.5 text-sm text-espresso/85">
                <MapPin className="h-4 w-4 shrink-0 text-champagne-gold mt-0.5" />
                <span>{PROJECT_DATA.regulatory.address}</span>
              </div>
              <a
                href={PROJECT_DATA.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs font-medium text-ivory hover:bg-champagne-gold transition-colors"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Work / School / Health tables */}
          <div
            data-location-reveal
            className="lg:col-span-6 flex flex-col justify-between gap-7"
          >
            <div>
              <p className="text-left font-sans text-[16px] font-medium text-espresso mb-5">
                {PROJECT_DATA.location.subtitle}
              </p>
              <div className="flex flex-col gap-7">
            {PROJECT_DATA.location.categories.map((category) => {
              const Icon =
                CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? MapPin;
              return (
                <div key={category.id}>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Icon className="h-4 w-4 text-champagne-gold stroke-[1.7]" />
                    <h3 className="font-serif-display italic font-bold text-2xl text-espresso">
                      {category.title}
                    </h3>
                  </div>

                  <dl className="divide-y divide-champagne-gold/25 border-t border-champagne-gold/35">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm"
                      >
                        <dt className="text-espresso/85">{item.name}</dt>
                        <dd className="font-semibold tabular-nums text-espresso whitespace-nowrap">
                          {item.distance}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
              </div>
            </div>
            <p className="text-xs text-espresso/55">
              Travel times and distances are approximate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
