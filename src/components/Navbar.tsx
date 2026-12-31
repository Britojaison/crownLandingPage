"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECT_DATA, getWhatsAppUrl } from "@/data/project";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Floor Plans", href: "#floor-plans" },
  { label: "Interiors", href: "#interiors" },
  { label: "Amenities", href: "#amenities" },
  { label: "Pricing", href: "#pricing" },
  { label: "Location", href: "#location" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const THRESHOLD = 6;
    const TOP_ALWAYS_VISIBLE = 80;
    let ticking = false;

    const updateNavbar = () => {
      const currentY = Math.max(window.scrollY, 0);
      setScrolled(currentY > 40);

      if (currentY <= TOP_ALWAYS_VISIBLE) {
        setIsVisible(true);
      } else {
        const delta = currentY - lastScrollY.current;
        if (Math.abs(delta) >= THRESHOLD) {
          if (delta > 0) {
            setIsVisible(false);
          } else {
            setIsVisible(true);
          }
          lastScrollY.current = currentY;
        }
      }

      if (currentY <= TOP_ALWAYS_VISIBLE) {
        lastScrollY.current = currentY;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavbar);
      }
    };

    lastScrollY.current = Math.max(window.scrollY, 0);
    updateNavbar();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showNavbar = isVisible || mobileOpen;

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-0 pointer-events-none transition-[transform,opacity] duration-300 ease-out will-change-transform ${
          showNavbar ? "translate-y-0 opacity-100" : "-translate-y-[140%] opacity-0"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`navbar mx-auto flex items-center justify-between rounded-full bg-pure-white/95 backdrop-blur-md px-5 sm:px-7 py-2.5 sm:py-3 transition-shadow duration-300 border border-beige/70 ${
            showNavbar ? "pointer-events-auto" : "pointer-events-none"
          } ${
            scrolled ? "shadow-[0_10px_30px_rgba(41,26,18,0.10)]" : "shadow-[0_4px_20px_rgba(41,26,18,0.06)]"
          }`}
        >
          {/* Original Cinco Logo */}
          <a
            href="#top"
            className="flex items-center gap-2 shrink-0"
            aria-label="Cinco Crown Home"
          >
            <Image
              src="/images/logo/cinco-logo.png"
              alt="Cinco — Perfect Harmony"
              width={158}
              height={40}
              priority
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </a>

          {/* Right side matching PDF: contact number + Book a site visit pill */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            <a
              href={PROJECT_DATA.contact.phoneHref}
              className="text-sm lg:text-[15px] font-medium tracking-wide text-espresso hover:text-champagne-gold transition-colors whitespace-nowrap"
            >
              {PROJECT_DATA.contact.phoneDisplay}
            </a>
            <a
              href="#site-visit"
              className="inline-flex items-center justify-center rounded-full bg-royal-gold hover:bg-champagne-gold text-espresso hover:text-pure-white font-medium text-sm px-6 py-2.5 transition-colors duration-300 whitespace-nowrap"
            >
              Book a site visit
            </a>
          </div>

          {/* Mobile actions */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={PROJECT_DATA.contact.phoneHref}
              aria-label={`Call ${PROJECT_DATA.contact.phoneDisplay}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-beige text-espresso hover:bg-beige/40 transition-colors"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-ivory"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-espresso/50 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[min(86vw,340px)] flex-col bg-ivory px-6 py-6 shadow-2xl"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between border-b border-beige pb-4">
                <Image
                  src="/images/logo/cinco-logo.png"
                  alt="Cinco — Perfect Harmony"
                  width={130}
                  height={33}
                  className="h-7 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-beige text-espresso"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-6 flex flex-col divide-y divide-beige/70">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3.5 font-serif-display text-2xl text-espresso hover:text-champagne-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-3 border-t border-beige pt-5">
                <a
                  href="#site-visit"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-royal-gold py-3 text-sm font-medium text-espresso"
                >
                  Book a site visit
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PROJECT_DATA.contact.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-espresso/20 py-2.5 text-xs font-medium text-espresso"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call now
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-espresso/20 py-2.5 text-xs font-medium text-espresso"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
                <p className="pt-1 text-center text-xs text-espresso/65">
                  {PROJECT_DATA.contact.phoneDisplay}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
