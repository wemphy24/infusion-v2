"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How do I book an IV drip therapy session?",
    answer:
      "Booking is easy! You can book through our website by selecting your preferred treatment and location, or contact us directly via WhatsApp or phone. We offer both clinic appointments and home service across Bali. Our team will confirm your booking and arrange the best time for your treatment.",
  },
  {
    question: "Are your medical professionals certified?",
    answer:
      "Absolutely. All our doctors and nurses are fully licensed and certified with valid STR (Surat Tanda Registrasi) from the Indonesian Ministry of Health. Our medical team has extensive experience in IV therapy and emergency care, ensuring safe and professional service at all times.",
  },
  {
    question: "How long does an IV drip therapy session take?",
    answer:
      "Most IV drip treatments take between 30-75 minutes depending on the specific treatment and your individual needs. During the consultation, our medical team will advise on the expected duration. We recommend setting aside extra time for initial assessment and post-treatment rest.",
  },
  {
    question: "What areas in Bali do you cover?",
    answer:
      "We provide service across all major areas in Bali including Seminyak, Canggu, Legian, Uluwatu, Kuta, Ubud, Pererenan, Tibubeneng, Nusa Dua, Umalas, Sanur, Kerobokan, and Denpasar. Our home service team can reach your villa, hotel, or residence anywhere in these areas.",
  },
  {
    question: "Are the IV drip treatments safe?",
    answer:
      "Yes, safety is our top priority. We use only medical-grade products and sterile equipment. Each treatment is administered by certified medical professionals who will assess your health condition before proceeding. We follow strict medical protocols and hygiene standards to ensure your safety and comfort.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-18 bg-brand-green/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-section-heading text-text-primary">
              Frequently Asked Questions
            </h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              Find answers to common questions about our IV therapy services
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-sm bg-white overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 sm:px-8 py-6 flex items-center justify-between text-left hover:bg-brand-gray transition-colors duration-200"
                >
                  <span className="text-lg font-semibold text-text-primary pr-8">
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 ${
                      openIndex === index
                        ? "rotate-180 bg-brand-green text-white"
                        : "bg-bg-sand"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 sm:px-8 pb-6 pt-4">
                    <p className="text-body text-text-secondary leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="text-center flex flex-col gap-4 items-center">
            <p className="text-body text-text-secondary">
              Still have questions? We're here to help.
            </p>
            <a
              href="#final-cta"
              className="rounded-sm inline-flex items-center justify-center px-8 py-4 bg-brand-green w-fit text-white text-button font-medium hover:opacity-90 transition-opacity duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
