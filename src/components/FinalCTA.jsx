import { FaWhatsapp } from "react-icons/fa";
import { LuPhone } from "react-icons/lu";

export default function FinalCTA() {
  return (
    <section id="final-cta" className="py-18">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex flex-col gap-8">
          <h2 className="text-section-heading text-black">
            Ready to Feel Your Best?
          </h2>
          <p className="text-body text-black/80 max-w-2xl mx-auto">
            Get in touch with our team to discuss your needs and schedule your
            IV therapy session. We're here to help you feel revitalized and
            refreshed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm inline-flex items-center gap-2 justify-center w-full sm:w-auto px-8 py-4 bg-brand-green text-white  text-button font-medium hover:bg-brand-green/90 transition-colors duration-200"
            >
              <FaWhatsapp className="size-6" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href="tel:+6281234567890"
              className="rounded-sm inline-flex items-center gap-4 justify-center w-full sm:w-auto px-8 py-4 bg-brand-gray text-black text-button font-medium hover:opacity-80 transition-opacity duration-200"
            >
              <LuPhone className="size-6" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-black/70">
            <a href="#products" className="hover:text-black transition-colors">
              View Products
            </a>
            <span>•</span>
            <a href="#coverage" className="hover:text-black transition-colors">
              Check Coverage
            </a>
            <span>•</span>
            <a
              href="#medical-team"
              className="hover:text-black transition-colors"
            >
              Our Team
            </a>
            <span>•</span>
            <a href="#faq" className="hover:text-black transition-colors">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
