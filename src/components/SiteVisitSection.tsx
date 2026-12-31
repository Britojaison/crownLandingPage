"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { PROJECT_DATA, getWhatsAppUrl, type BhkOption } from "@/data/project";
import EnquiryForm from "./EnquiryForm";

interface SiteVisitSectionProps {
  selectedBhk: BhkOption;
  onBhkChange: (bhk: BhkOption) => void;
}

export default function SiteVisitSection({
  selectedBhk,
  onBhkChange,
}: SiteVisitSectionProps) {
  return (
    <section
      id="site-visit"
      className="brochure-section relative flex items-center bg-[#DED3C6] overflow-hidden py-16 sm:py-20 lg:py-16"
    >
      {/* Background campaign image — man seated beside a tiger */}
      <div className="absolute inset-0">
        <div className="relative h-full w-full lg:w-[68%]">
          <Image
            src={PROJECT_DATA.siteVisit.image}
            alt={PROJECT_DATA.siteVisit.imageAlt}
            fill
            loading="lazy"
            decoding="async"
            sizes="(max-width: 1024px) 100vw, 68vw"
            className="object-cover object-[42%_center] lg:object-left"
          />
        </div>
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(222,211,198,0) 40%, rgba(222,211,198,0.82) 56%, rgba(222,211,198,0.97) 66%, #DED3C6 74%)",
          }}
          aria-hidden="true"
        />
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(222,211,198,0.18) 0%, rgba(222,211,198,0.72) 48%, rgba(222,211,198,0.96) 72%, #DED3C6 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Foreground right-aligned content + luxury enquiry form */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-52 sm:pt-64 lg:pt-0">
        <div className="ml-auto max-w-[460px]">
          <h2 className="section-heading whitespace-pre-line">
            {PROJECT_DATA.siteVisit.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-espresso/80 leading-relaxed">
            {PROJECT_DATA.siteVisit.subtitle}
          </p>

          <div className="mt-4 mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-espresso">
            <a
              href={PROJECT_DATA.contact.phoneHref}
              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-champagne-gold transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              Call {PROJECT_DATA.contact.phoneDisplay}
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-champagne-gold transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Message on WhatsApp
            </a>
          </div>

          <EnquiryForm
            variant="vertical"
            source="site-visit-form"
            title={PROJECT_DATA.siteVisit.formHeading}
            submitLabel="Book my site visit"
            selectedBhk={selectedBhk}
            onBhkChange={onBhkChange}
          />
        </div>
      </div>
    </section>
  );
}
