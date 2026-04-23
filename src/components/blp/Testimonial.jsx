import Image from "next/image";
import { FaStar } from "react-icons/fa6";

const testimonials = [
  {
    quote:
      "The process was clear from the beginning, and there were no hidden surprises. They handled everything professionally and kept me informed at every stage.",
    firstName: "Rachel",
    lastInitial: "Lopez",
    country: "USA",
    businessType: "Food & Beverage",
    initial: "R",
  },
  {
    quote:
      "I appreciated how transparent and efficient the team was. They explained every step in simple terms and delivered exactly what was promised.",
    firstName: "Daniel",
    lastInitial: "Kim",
    country: "South Korea",
    businessType: "Startup Founder",
    initial: "D",
  },
  {
    quote:
      "Working with them gave me real peace of mind. Everything was handled smoothly, and I always knew what to expect in terms of cost and timeline.",
    firstName: "Sophie",
    lastInitial: "Martin",
    country: "France",
    businessType: "Retail Business",
    initial: "S",
  },
];

export default function Testimonial() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-paper px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <h2
            id="testimonials-heading"
            className="text-2xl font-medium italic text-ink"
          >
            Founders Who Set Up Their PT PMA With Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <figure
                key={i}
                className="rounded-xl border border-line p-6 flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} className="text-yellow-500 size-6" />
                  ))}
                </div>
                <blockquote className="text-ink">“{t.quote}”</blockquote>
                <div className="border border-line"></div>
                <figcaption className="flex items-center gap-3">
                  <div className="bg-gray-200 size-10 object-cover rounded-full flex items-center justify-center">
                    {t.initial}
                  </div>

                  <div>
                    <p className="text-small font-medium text-ink">
                      {t.firstName} {t.lastInitial}.
                    </p>
                    <p className="text-micro text-text-secondary">
                      {t.businessType} · {t.country}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
