"use client";

import Image from "next/image";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function FinalCta() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !country.trim() || !businessType.trim()) return;

    const lines = [
      `Hi Bali Legal Partner,`,
      ``,
      `My name is ${name}. I'm based in ${country} and I'd like to set up a PT PMA for a ${businessType} business.`,
      email ? `` : null,
      email ? `You can also reach me at: ${email}` : null,
      ``,
      `Please send me the next steps.`,
    ]
      .filter(Boolean)
      .join("\n");

    const encoded = encodeURIComponent(lines);
    const waNumber = 6285798879888;
    const url = `https://wa.me/${waNumber}?text=${encoded}`;

    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "contact_form_submit", {
        business_type: businessType,
        country: country,
      });
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="bg-ink text-white px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl text-white text-center italic">
              Ready To Set Up Your PT PMA?
            </h2>
            <p className="text-white/70 text-center">
              Tell us about your business. We'll reply on WhatsApp within 12
              hours with your next steps and a free consultation booking link.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <Image
              src="/assets/cta-image.webp"
              width={0}
              height={0}
              sizes="100vw"
              alt="Call to action image"
              className="w-full h-96 md:h-125 object-cover rounded-xl"
              loading="lazy"
            />
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-gold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full rounded-lg bg-white/5 border border-white/20 text-white px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gold mb-2">
                  Where Are You Based?
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. Australia"
                  className="w-full rounded-lg bg-white/5 border border-white/20 text-white px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gold mb-2">
                  What Kind Of Business Will You Run In Bali?
                </label>
                <input
                  type="text"
                  required
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="e.g. Surf school, SaaS, restaurant"
                  className="w-full rounded-lg bg-white/5 border border-white/20 text-white px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gold mb-2">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full rounded-lg bg-white/5 border border-white/20 text-white px-4 py-3 outline-none"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer w-full rounded-lg bg-gold hover:bg-gold/90 text-black px-8 py-3 font-medium flex items-center gap-2 justify-center"
              >
                <FaWhatsapp className="size-6" />
                <span>Send To Bali Legal Partner</span>
              </button>

              <p className="text-sm text-white/50 text-center">
                Your message opens in WhatsApp with your details pre-filled. We
                reply within 12 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
