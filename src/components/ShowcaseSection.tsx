"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.0 },
          {
            scale: 1.08,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.from("[data-showcase-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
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
      id="showcase"
      ref={sectionRef}
      className="brochure-section relative flex items-end overflow-hidden bg-espresso py-24 sm:py-28 lg:py-24"
    >
      {/* Full-screen edge-to-edge architectural image with subtle zoom */}
      <div
        ref={imageRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src={PROJECT_DATA.showcase.image}
          alt={PROJECT_DATA.showcase.imageAlt}
          fill
          loading="lazy"
          decoding="async"
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Cinematic dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(25,15,10,0.28) 0%, rgba(25,15,10,0.34) 45%, rgba(25,15,10,0.82) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Foreground typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div>
          <div
            data-showcase-reveal
            className="mb-5 h-px w-16 bg-royal-gold"
            aria-hidden="true"
          />
          <h2
            data-showcase-reveal
            className="section-heading section-heading--white lg:whitespace-nowrap"
          >
            {PROJECT_DATA.showcase.heading}
          </h2>
          <div data-showcase-reveal className="mt-7">
            <a
              href="#site-visit"
              className="group inline-flex items-center gap-2.5 rounded-full bg-royal-gold hover:bg-champagne-gold px-7 py-3 text-sm font-medium text-espresso hover:text-pure-white transition-colors duration-300"
            >
              Book a site visit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs text-ivory/65 text-right">
          Artist&apos;s impression
        </p>
      </div>
    </section>
  );
}
