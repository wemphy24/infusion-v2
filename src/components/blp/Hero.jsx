import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  const message = encodeURIComponent(
    "Hi Bali Legal Partner, I'd like to book a free consultation about setting up a PT PMA. Could you help me?",
  );
  const url = `https://wa.me/6285798879888?text=${message}`;
  return (
    <section id="home" className="bg-paper px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="order-2 lg:order-1 flex flex-col gap-6">
            <h1 className="text-4xl font-semibold text-[#0A2540]">
              Set up your PT PMA in Bali. 7 days. Pay when it's done.
            </h1>
            <p className="text-text-primary">
              A fully licensed Indonesian law firm handling end-to-end company
              formation for foreign founders. AHU-registered. No upfront
              payment. Free consultation with our legal team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={url}
                className="flex items-center gap-2 justify-center rounded-lg px-8 py-3 bg-ink text-white font-medium hover:opacity-90 transition-opacity duration-200"
              >
                <FaWhatsapp className="size-6" />
                <span>Book Free Consultation</span>
              </a>
              <a
                href="#"
                className="rounded-lg text-center px-8 py-3 bg-brand-gray text-ink font-medium hover:bg-paper-stone transition-colors"
              >
                See What's Included
              </a>
            </div>
            <p className="font-mono text-xs text-ink">
              AHU-0092108 · NIB 0412230005881 · Licensed by the Indonesian
              Ministry of Law and Human Rights
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <Image
              src="/assets/hero-blp.png"
              alt="Bali Legal Partner team member reviewing PT PMA company formation documents in Bali office"
              width={0}
              height={0}
              sizes="(max-width: 768px) 100vw, 45vw"
              priority
              className="w-full h-64 sm:h-125 object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
