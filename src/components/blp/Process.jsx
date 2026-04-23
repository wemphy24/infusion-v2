const steps = [
  {
    num: "01",
    title: "Free Consultation",
    outcome: "Day 0 — your business mapped to the correct KBLI codes",
    body: "We meet on WhatsApp or video call to understand your business model, intended activities, and shareholder structure. We confirm your sector is open to foreign ownership under the Positive Investment List and map you to the correct KBLI codes before you commit.",
  },
  {
    num: "02",
    title: "Document Preparation",
    outcome: "Days 1-3 — notarial deed drafted, shareholder agreement signed",
    body: "Our legal team drafts the Deed of Establishment, articles of association, and shareholder agreement. You review, sign remotely or in person at our notary's office. We file the application with the Ministry of Law and Human Rights.",
  },
  {
    num: "03",
    title: "Ministry Approval & NIB",
    outcome: "Days 4-6 — AHU decree issued, NIB obtained via OSS-RBA",
    body: "The Ministry of Law approves your PT PMA and issues the AHU decree. We register your company on OSS-RBA and obtain your NIB (Business Identification Number). We handle every touchpoint with the Indonesian government so you don't.",
  },
  {
    num: "04",
    title: "Delivery & Payment",
    outcome: "Day 7 — AHU, NIB, NPWP delivered. Invoice issued. You pay.",
    body: "We deliver a complete company pack: AHU decree, NIB, tax ID (NPWP), notarial deed, and your company's registered office confirmation. Only at this point do we issue the invoice. If any item is missing, you do not pay.",
  },
];

export default function Process() {
  return (
    <section aria-labelledby="process-heading" className="bg-paper px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2
              id="process-heading"
              className="text-2xl font-medium italic text-ink"
            >
              How Your Company Gets Formed - Four Steps, Seven Days
            </h2>
            <p className="text-text-secondary">
              Transparent, fixed-scope, handled by licensed Indonesian lawyers
              and a registered notary.
            </p>
          </div>

          <ol className="grid md:grid-cols-2 gap-8">
            {steps.map((s) => (
              <li key={s.num} className="flex items-start gap-6">
                <span
                  aria-hidden="true"
                  className="text-gold leading-none shrink-0 font-medium text-2xl"
                >
                  {s.num}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-ink font-medium">{s.title}</h3>
                  <p className="font-mono text-sm text-text-secondary">
                    {s.outcome}
                  </p>
                  <p className="text-text-primary">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
