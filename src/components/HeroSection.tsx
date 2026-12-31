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
      {/* Screen-reader / SEO text (embedded visually in the campaign banner) */}
      <h1 className="sr-only">
        A Kingdom Called Home. {PROJECT_DATA.brand.projectName} —{" "}
        {PROJECT_DATA.hero.subtitle}. {PROJECT_DATA.hero.startingLabel}{" "}
        {PROJECT_DATA.hero.startingPrice}. {PROJECT_DATA.hero.offerBadge}.{" "}
        {PROJECT_DATA.hero.startingRate}.
      </h1>

      {/* Pure original banner at its exact 2049×1046 (1.96:1) aspect ratio */}
      <div className="hero-image-frame">
        <Image
          src={PROJECT_DATA.hero.image}
          alt={PROJECT_DATA.hero.imageAlt}
          width={2049}
          height={1046}
          priority
          sizes="100vw"
          className="block w-full h-full object-cover object-center"
        />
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
