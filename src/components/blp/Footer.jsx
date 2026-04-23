import Link from "next/link";

const services = [
  { label: "PT PMA Company Formation", href: "/company-formation" },
  { label: "Accounting & Tax Compliance", href: null },
  { label: "KITAS & Visa Services", href: null },
  { label: "Legal Consultation", href: null },
  { label: "Ongoing Corporate Compliance", href: null },
];

const legals = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Engagement Letter Sample", href: "/engagement-letter" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink-deep text-paper-stone px-4 sm:px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-white">Bali Legal Partner</p>
              <p className="text-sm font-mono text-paper-stone/70">
                PT. Bali Legal Partner
              </p>
              <p className="text-sm text-paper-stone/80 leading-relaxed">
                Licensed Indonesian law firm specializing in foreign investment
                and company formation.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-white">Services</p>
              <ul className="space-y-2 text-sm">
                {services.map((s) => (
                  <li key={s.label}>
                    {s.href ? (
                      <Link
                        href={s.href}
                        className="text-paper-stone/80 hover:text-white"
                      >
                        {s.label}
                      </Link>
                    ) : (
                      <span className="text-paper-stone/50">{s.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-2">
              <p className="font-heading text-white">Legal</p>
              <ul className="space-y-2 text-sm">
                {legals.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-paper-stone/80 hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2">
              <p className="font-heading text-white">Contact</p>
              <address className="not-italic text-sm text-paper-stone/80 space-y-4">
                <div>
                  <p className="text-sm font-mono uppercase tracking-widest text-gold">
                    Office
                  </p>
                  <p>Denpasar, Bali</p>
                  <p>Indonesia</p>
                </div>
                <div>
                  <p className="text-sm font-mono uppercase tracking-widest text-gold">
                    Email
                  </p>
                  <a
                    href="mailto:info@balilegalpartner.com"
                    className="hover:text-white"
                  >
                    info@balilegalpartner.com
                  </a>
                </div>
                <div>
                  <p className="text-sm font-mono uppercase tracking-widest text-gold">
                    WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/6285798879888`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    +6285798879888
                  </a>
                </div>
              </address>
            </div>
          </div>

          <div className="border border-white/10"></div>
          <div className="flex flex-col md:flex-row justify-between gap-4 text-sm font-mono text-paper-stone/60">
            <p>
              © {year} PT. Bali Legal Partner. AHU-0092108 · NIB 0412230005881 ·
              KADIN 240730-083119911
            </p>
            <p>All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
