import Image from "next/image";
import { PROJECT_DATA, getWhatsAppUrl } from "@/data/project";

export default function Footer() {
  return (
    <footer
      id="privacy-policy"
      className="bg-espresso text-ivory/80 border-t border-champagne-gold/25"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 items-start">
          {/* Brand */}
          <div className="md:col-span-3">
            <Image
              src={PROJECT_DATA.brand.logoPath}
              alt="Cinco — Perfect Harmony"
              width={150}
              height={38}
              className="h-8 w-auto object-contain brightness-0 invert opacity-90"
            />
            <p className="mt-3 text-xs tracking-[0.2em] uppercase text-champagne-gold">
              {PROJECT_DATA.brand.projectName}
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-2 text-xs sm:text-sm">
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-gold font-medium">
              Contact
            </p>
            <p className="text-ivory/90">{PROJECT_DATA.regulatory.address}</p>
            <p>
              <a
                href={PROJECT_DATA.contact.phoneHref}
                className="text-ivory hover:text-royal-gold transition-colors"
              >
                {PROJECT_DATA.contact.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-royal-gold transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </p>
          </div>

          {/* Regulatory */}
          <div className="md:col-span-3 space-y-2 text-xs sm:text-sm">
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-gold font-medium">
              Regulatory
            </p>
            <p className="text-ivory/90">
              RERA: {PROJECT_DATA.regulatory.reraNumber}
            </p>
            <p>
              <a
                href={PROJECT_DATA.regulatory.reraPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-royal-gold transition-colors"
              >
                {PROJECT_DATA.regulatory.reraPortal}
              </a>
            </p>
          </div>

          {/* Disclaimer */}
          <div className="md:col-span-3 space-y-2 text-xs leading-relaxed text-ivory/70">
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-gold font-medium">
              Disclaimer &amp; Privacy
            </p>
            <p>{PROJECT_DATA.regulatory.disclaimer}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-ivory/15 pt-6 text-xs text-ivory/55">
          <p>
            &copy; {new Date().getFullYear()} {PROJECT_DATA.brand.developer}. All
            rights reserved.
          </p>
          <p>
            Privacy notice: Information entered on this page is used only to respond
            to your Cinco Crown enquiry once CRM integration is enabled.
          </p>
        </div>
      </div>
    </footer>
  );
}
