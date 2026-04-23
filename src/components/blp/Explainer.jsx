const facts_left = [
  {
    label: "Minimum investment commitment",
    value: "Rp 10 billion per KBLI code (excl. land & building)",
  },
  { label: "Minimum paid-up capital", value: "Rp 2.5 billion" },
  {
    label: "Maximum foreign ownership",
    value: "100% in most sectors (check Positive Investment List)",
  },
  {
    label: "Typical setup time",
    value: "7-10 working days (with Bali Legal Partner)",
  },
];
const facts_right = [
  {
    label: "Required documents",
    value: "Shareholder passports, photographs, addresses, proposed KBLI codes",
  },
  {
    label: "Founder presence in Indonesia",
    value: "Not required — remote notarization possible",
  },
  {
    label: "Annual obligations",
    value:
      "BKPM investment report (LKPM), corporate tax filings, sector licenses",
  },
  {
    label: "Ongoing legal entity fee",
    value: "Paid annually, separate from formation",
  },
];

export default function Explainer() {
  return (
    <section
      aria-labelledby="explainer-heading"
      className="bg-ink text-white px-4 py-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-medium italic">What is a PT PMA?</h2>
          <div className="flex flex-col gap-6 text-[#F1EEE6]">
            <p>
              A PT PMA (<em>Perseroan Terbatas Penanaman Modal Asing</em>) is
              the Indonesian legal entity that allows foreign nationals to own
              and operate a business in Indonesia. It is the only corporate
              structure that permits up to 100% foreign equity in most sectors
              open under Indonesia's Positive Investment List.
            </p>
            <p>
              Setting up a PT PMA is regulated by the Ministry of Investment
              (BKPM) and the Ministry of Law and Human Rights. The process
              requires: approval of the company's KBLI business classification
              codes, a notarial Deed of Establishment, a minimum investment
              commitment, AHU ministerial approval, an NIB issued via the
              OSS-RBA platform, and a tax ID (NPWP).
            </p>
            <p>
              A PT PMA is distinct from a local PT, which is only available to
              Indonesian citizens. Foreign founders cannot legally own a local
              PT. Attempting to do so via a nominee shareholder arrangement is
              illegal under Indonesian law and exposes the foreign investor to
              loss of capital and criminal liability.
            </p>
          </div>
        </div>

        <div className="border border-white/10 my-6" />

        <div className="grid md:grid-cols-2 gap-8">
          <dl className="flex flex-col gap-6">
            {facts_left.map((f) => (
              <div key={f.label}>
                <dt className="text-sm font-mono uppercase tracking-widest text-gold">
                  {f.label}
                </dt>
                <dd className="text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
          <dl className="flex flex-col gap-6">
            {facts_right.map((f) => (
              <div key={f.label}>
                <dt className="text-sm font-mono uppercase tracking-widest text-gold">
                  {f.label}
                </dt>
                <dd className="text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
