import Image from "next/image";

export const faqs = [
  {
    q: "How long does a PT PMA take to register?",
    a: "Typically 7 to 10 working days from the moment we receive your documents and confirmation to proceed. Delays usually come from incomplete shareholder passports or sector-specific licenses required before company activation. We flag any such dependency in the free consultation before you commit.",
  },
  {
    q: "What is the minimum capital required for a PT PMA?",
    a: "Under current BKPM regulations, a PT PMA requires a minimum investment commitment of Rp 10 billion per KBLI business classification code, excluding the value of land and buildings. The minimum paid-up capital — the amount actually placed into the company — is Rp 2.5 billion. These figures are set by Indonesian government regulation and are not adjustable. We confirm the correct amounts for your specific sector during consultation.",
  },
  {
    q: "Can I own 100% of my PT PMA as a foreign national?",
    a: "In most sectors, yes. Indonesia's Positive Investment List permits full foreign ownership across the majority of business activities. Some restricted sectors — certain media, retail, and transport categories — require an Indonesian partner or cap foreign ownership at a specified percentage. We verify your sector's status before you commit any capital.",
  },
  {
    q: "Do I need to be in Indonesia to set up a PT PMA?",
    a: "No. We can register your PT PMA while you remain abroad. Your signature is required on the notarial Deed of Establishment — this can be completed via licensed remote notarization or by courier with apostilled and legalized signatures. We guide you through whichever route is practical for your country of residence.",
  },
  {
    q: "What happens after my PT PMA is registered?",
    a: "Once registered, your PT PMA has ongoing compliance obligations: quarterly BKPM investment reports (LKPM), monthly and annual corporate tax filings, and renewal of sector-specific licenses. These are your legal responsibility as a shareholder. Bali Legal Partner offers ongoing compliance services so you can focus on operating your business — scope and pricing discussed separately after formation.",
  },
];
export default function Faq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-paper px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <Image
            src="/assets/faq-image.webp"
            width={0}
            height={0}
            sizes="100vw"
            alt="Frequently asked question about legal image"
            className="w-full h-96 md:h-125 object-cover rounded-xl"
            loading="lazy"
          />
          <div className="flex flex-col gap-6">
            <h2
              id="faq-heading"
              className="text-2xl font-medium italic text-ink"
            >
              Common Questions About PT PMA Formation
            </h2>
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((item, i) => (
                <details key={i} className="group py-5">
                  <summary className="flex justify-between items-start gap-6 cursor-pointer list-none">
                    <h3 className="text-ink">{item.q}</h3>
                    <span
                      aria-hidden="true"
                      className="text-2xl font-light group-open:rotate-45 transition-transform shrink-0"
                    >
                      +
                    </span>
                  </summary>
                  <p className=" text-text-secondary mt-4">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
