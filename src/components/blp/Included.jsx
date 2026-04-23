const items = [
  {
    title: "AHU Decree",
    body: "The Ministry of Law's official approval establishing your company as a legal entity. This is the birth certificate of your business.",
  },
  {
    title: "NIB (Business Identification Number)",
    body: "Your 13-digit unique business ID issued through the OSS-RBA platform. Required for banking, licensing, and contracts.",
  },
  {
    title: "NPWP (Tax ID)",
    body: "Your company tax identification number. Issued by the Indonesian tax office. Required before issuing any invoice.",
  },
  {
    title: "Notarial Deed of Establishment",
    body: "Original signed and stamped deed drafted by our partner notary. Required for opening bank accounts and registering property.",
  },
  {
    title: "Articles of Association",
    body: "Your company's governance document — shareholder rights, board structure, dividend rules. Legally binding from day one.",
  },
  {
    title: "12 months registered office address",
    body: "A legitimate Bali business address registered with the Ministry. Required by Indonesian law. Renewable after year one.",
  },
];

export default function Included() {
  return (
    <section
      id="whats-included"
      aria-labelledby="included-heading"
      className="bg-paper px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2
              id="included-heading"
              className="text-2xl italic font-medium text-ink"
            >
              What You Receive In Your Company Pack
            </h2>
            <p className="text-text-secondary">
              Every document your PT PMA legally requires to operate in
              Indonesia. Delivered digitally and in hard copy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-line bg-white p-6 flex flex-col gap-2"
              >
                <h3 className="text-ink">{item.title}</h3>
                <p className="text-text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
