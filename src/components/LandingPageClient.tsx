"use client";

import { useState } from "react";
import type { BhkOption } from "@/data/project";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import OverviewSection from "./OverviewSection";
import ShowcaseSection from "./ShowcaseSection";
import FloorPlansSection from "./FloorPlansSection";
import InteriorsSection from "./InteriorsSection";
import AmenitiesSection from "./AmenitiesSection";
import PricingSection from "./PricingSection";
import LocationSection from "./LocationSection";
import FaqSection from "./FaqSection";
import SiteVisitSection from "./SiteVisitSection";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

export default function LandingPageClient() {
  const [selectedBhk, setSelectedBhk] = useState<BhkOption>("2 BHK");

  return (
    <>
      <Navbar />
      <main>
        <HeroSection selectedBhk={selectedBhk} onBhkChange={setSelectedBhk} />
        <OverviewSection />
        <ShowcaseSection />
        <FloorPlansSection onSelectForEnquiry={setSelectedBhk} />
        <InteriorsSection />
        <AmenitiesSection />
        <PricingSection onSelectForEnquiry={setSelectedBhk} />
        <LocationSection />
        <FaqSection />
        <SiteVisitSection selectedBhk={selectedBhk} onBhkChange={setSelectedBhk} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
