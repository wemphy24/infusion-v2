import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

const message = encodeURIComponent(
  "Hi Bali Legal Partner, I'd like to book a free consultation for PT PMA formation (Rp 30,000,000). Can you send me the next steps?",
);
const url = `https://wa.me/6285798879888?text=${message}`;

const included = [
  "AHU Ministry of Law registration",
  "NIB issuance via OSS-RBA",
  "Tax ID (NPWP) registration",
  "Notarial Deed of Establishment",
  "12 months of registered office address",
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-paper-stone px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 items-center">
            <h2 className="text-2xl font-medium italic text-ink">
              One Fixed Fee. No Hidden Costs. No Deposits.
            </h2>
            <p className="text-text-secondary">
              Transparent pricing with complete clarity from start to finish.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-fit bg-white rounded-xl border border-line p-6">
              <div className="flex flex-col gap-4">
                <span className="w-fit font-mono text-xs uppercase tracking-widest bg-sage-soft text-sage px-3 py-1 rounded-full">
                  Paid on delivery
                </span>
                <p className="text-ink">Rp 30,000,000</p>
                <p className="text-text-secondary">
                  ≈ USD 1,850 · AUD 2,820 · EUR 1,720
                </p>

                <div className="border border-line"></div>

                <p className="text-sm font-mono uppercase tracking-widest text-text-secondary">
                  Included
                </p>
                <ul className="space-y-2">
                  {included.map((item) => (
                    <li key={item} className="flex gap-3 text-text-primary">
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>

                <Link
                  href={url}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 justify-center rounded-lg bg-ink text-white px-8 py-3 font-medium hover:opacity-90 transition-opacity duration-200"
                >
                  <FaWhatsapp className="size-6" />
                  <span>Book Free Consultation</span>
                </Link>
                <p className="text-sm text-text-primary text-center">
                  Exchange rates reviewed quarterly. Final invoice settled in
                  IDR.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
