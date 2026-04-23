const credentials = [
  { code: "AHU-0092108", line1: "Ministry of Law", line2: "& Human Rights" },
  {
    code: "NIB 0412230005881",
    line1: "Business Identification",
    line2: "Number (OSS-RBA)",
  },
  {
    code: "KADIN 240730-083119911",
    line1: "Indonesian Chamber",
    line2: "of Commerce",
  },
  {
    code: "PT. Bali Legal Partner",
    line1: "Registered Indonesian",
    line2: "Legal Entity",
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Legal credentials and registrations"
      className="bg-paper-stone border-y border-line px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {credentials.map((c) => (
            <div key={c.code} className="text-center md:text-left">
              <p className="font-mono text-sm font-medium text-ink">{c.code}</p>
              <p className="text-sm text-text-secondary">{c.line1}</p>
              <p className="text-sm text-text-secondary">{c.line2}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
