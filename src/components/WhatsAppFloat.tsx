"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/project";

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Cinco India on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#1F9D4C] text-pure-white shadow-[0_10px_28px_rgba(31,157,76,0.35)] hover:scale-105 hover:bg-[#19823F] transition-all duration-300"
    >
      <MessageCircle className="h-6 w-6 stroke-[2]" />
    </a>
  );
}
