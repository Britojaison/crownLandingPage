"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
  FileClock,
  MessageCircle,
} from "lucide-react";
import {
  PROJECT_DATA,
  getWhatsAppUrl,
  type BhkOption,
  type FloorPlanItem,
} from "@/data/project";

interface FloorPlansSectionProps {
  onSelectForEnquiry: (bhk: BhkOption) => void;
}

export default function FloorPlansSection({
  onSelectForEnquiry,
}: FloorPlansSectionProps) {
  const [activeBhk, setActiveBhk] = useState<BhkOption>("2 BHK");
  const [activePlanId, setActivePlanId] = useState<string>("2bhk-a");
  const [zoom, setZoom] = useState(1);
  const [fullscreenPlan, setFullscreenPlan] = useState<FloorPlanItem | null>(null);

  const filteredPlans: readonly FloorPlanItem[] =
    PROJECT_DATA.floorPlans.items.filter((p) => p.bhk === activeBhk);
  const currentPlan: FloorPlanItem =
    filteredPlans.find((p) => p.id === activePlanId) ?? filteredPlans[0];

  const handleBhkSwitch = (bhk: BhkOption) => {
    setActiveBhk(bhk);
    const first = PROJECT_DATA.floorPlans.items.find((p) => p.bhk === bhk);
    if (first) setActivePlanId(first.id);
    setZoom(1);
  };

  useEffect(() => {
    if (!fullscreenPlan) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreenPlan(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreenPlan]);

  return (
    <section
      id="floor-plans"
      className="brochure-section flex items-center bg-ivory py-14 sm:py-16 lg:py-10 border-t border-beige"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Separate full-width header row: 2-line heading top-left, description top-right */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:mb-7">
          <h2 className="section-heading whitespace-pre-line">
            {PROJECT_DATA.floorPlans.heading}
          </h2>
          <p className="max-w-[380px] text-sm leading-relaxed text-espresso/75 sm:pb-1 sm:text-[15px]">
            {PROJECT_DATA.floorPlans.subtitle}
          </p>
        </div>

        {/* Three-column editorial desktop layout neatly aligned beneath the header row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 items-start">
          {/* LEFT COLUMN: Vertically stacked 2 BHK / 3 BHK configuration selector */}
          <div className="lg:col-span-2">
            <div
              className="flex flex-row lg:flex-col gap-2.5"
              role="tablist"
              aria-label="Apartment configuration"
            >
              {(["2 BHK", "3 BHK"] as const).map((bhk) => {
                const isActive = activeBhk === bhk;
                return (
                  <button
                    key={bhk}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleBhkSwitch(bhk)}
                    className={`flex flex-1 lg:flex-none items-center justify-between px-4 py-3.5 text-sm font-medium tracking-wider transition-all duration-300 border ${
                      isActive
                        ? "bg-espresso border-espresso text-ivory"
                        : "bg-transparent border-beige text-espresso hover:border-champagne-gold"
                    }`}
                  >
                    <span>{bhk}</span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        isActive ? "translate-x-0.5 text-royal-gold" : "text-espresso/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER COLUMN: Plan selector tabs + High-res Floor Plan viewer */}
          <div className="lg:col-span-6 flex flex-col min-w-0">
            {/* Horizontal layout tabs */}
            <div
              className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-4 border-b border-beige"
              role="tablist"
              aria-label={`${activeBhk} floor plan types`}
            >
              {filteredPlans.map((plan) => {
                const active = currentPlan.id === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActivePlanId(plan.id);
                      setZoom(1);
                    }}
                    className={`flex-1 min-w-[60px] whitespace-nowrap px-2.5 py-2 text-center text-xs sm:text-sm font-medium transition-colors duration-200 border ${
                      active
                        ? "bg-espresso border-espresso text-ivory"
                        : "bg-pure-white border-beige text-espresso/80 hover:border-champagne-gold hover:text-espresso"
                    }`}
                  >
                    {plan.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive Viewer Stage */}
            <div className="mt-5 relative border border-beige bg-pure-white overflow-hidden">
              {/* Zoom & Fullscreen Controls */}
              {currentPlan.isAvailable && currentPlan.image && (
                <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-pure-white/95 backdrop-blur-sm border border-beige p-1">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    disabled={zoom <= 1}
                    aria-label="Zoom out floor plan"
                    className="p-1.5 text-espresso hover:text-champagne-gold disabled:opacity-35 transition-colors"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="text-[11px] font-medium tabular-nums text-espresso/80 min-w-[36px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                    disabled={zoom >= 2}
                    aria-label="Zoom in floor plan"
                    className="p-1.5 text-espresso hover:text-champagne-gold disabled:opacity-35 transition-colors"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullscreenPlan(currentPlan)}
                    aria-label="View floor plan full screen"
                    className="p-1.5 text-espresso hover:text-champagne-gold border-l border-beige pl-2 transition-colors"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPlan.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[4/4.2] w-full flex items-center justify-center p-4 sm:p-5 lg:aspect-auto lg:h-[min(56svh,520px)] overflow-auto"
                >
                  {currentPlan.isAvailable && currentPlan.image ? (
                    <div
                      className="relative w-full h-full transition-transform duration-300 ease-out origin-center"
                      style={{ transform: `scale(${zoom})` }}
                    >
                      <Image
                        src={currentPlan.image}
                        alt={`${currentPlan.title} published floor plan`}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-champagne-gold/50 bg-ivory/70 px-6 py-10 text-center">
                      <FileClock className="h-9 w-9 text-champagne-gold mb-4 stroke-[1.5]" />
                      <p className="font-serif-display text-2xl text-espresso">
                        {currentPlan.title}
                      </p>
                      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-champagne-gold font-medium">
                        Drawing pending from client
                      </p>
                      <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-espresso/75">
                        {currentPlan.note}
                      </p>
                      <a
                        href={getWhatsAppUrl(
                          `Hello Cinco India, please share the floor plan and room dimensions for Cinco Crown ${currentPlan.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 border border-espresso px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Request on WhatsApp
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {currentPlan.isAvailable && (
              <p className="mt-2.5 text-[11px] text-espresso/55">
                Published layout illustration. Use controls to zoom or open full screen.
              </p>
            )}
          </div>

          {/* RIGHT COLUMN: Specifications, room dimensions & enquiry CTA */}
          <div className="lg:col-span-4 lg:pl-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPlan.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-serif-display text-3xl sm:text-4xl text-espresso font-normal">
                  {currentPlan.title}
                </h3>

                <div className="mt-4 h-px w-full bg-champagne-gold/35" aria-hidden="true" />

                {/* Room dimensions when verified (Toilet (Master) excluded) */}
                {currentPlan.rooms.length > 0 ? (
                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-espresso/60 mb-3">
                      Published Room Sizes
                    </p>
                    <dl className="divide-y divide-beige border-y border-beige">
                      {currentPlan.rooms
                        .filter((room) => room.label !== "Toilet (Master)")
                        .map((room) => (
                          <div
                            key={room.label}
                            className="flex items-center justify-between py-2.5 text-sm"
                          >
                            <dt className="text-espresso/80">{room.label}</dt>
                            <dd className="font-medium tabular-nums text-espresso">
                              {room.dimension}
                            </dd>
                          </div>
                        ))}
                    </dl>
                  </div>
                ) : (
                  <div className="mt-4 border border-beige bg-beige/25 p-4 text-sm text-espresso/80">
                    Exact room dimensions are intentionally left blank until the
                    official client floor plan is supplied.
                  </div>
                )}

                {/* Enquiry CTA */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#site-visit"
                    onClick={() => onSelectForEnquiry(currentPlan.bhk)}
                    className="group inline-flex items-center gap-2.5 border border-espresso bg-espresso px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ivory hover:bg-champagne-gold hover:border-champagne-gold transition-colors duration-300"
                  >
                    Ask about {currentPlan.label}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                  {currentPlan.isAvailable && currentPlan.image && (
                    <button
                      type="button"
                      onClick={() => setFullscreenPlan(currentPlan)}
                      className="inline-flex items-center gap-2 border border-beige px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-espresso hover:border-champagne-gold transition-colors"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      Full screen
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {fullscreenPlan && fullscreenPlan.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/90 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setFullscreenPlan(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${fullscreenPlan.title} full screen floor plan`}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-[960px] flex-col bg-pure-white border border-beige"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-beige px-5 py-3.5">
                <div>
                  <p className="font-serif-display text-2xl text-espresso">
                    {fullscreenPlan.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFullscreenPlan(null)}
                  aria-label="Close full screen floor plan"
                  className="inline-flex h-9 w-9 items-center justify-center border border-beige text-espresso hover:bg-ivory transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative h-[72vh] w-full p-4 sm:p-6 overflow-auto bg-ivory/40">
                <div className="relative mx-auto h-full w-full min-h-[420px]">
                  <Image
                    src={fullscreenPlan.image}
                    alt={`${fullscreenPlan.title} full screen drawing`}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
