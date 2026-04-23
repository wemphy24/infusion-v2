import { AiOutlineMedicineBox } from "react-icons/ai";
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineGlobe } from "react-icons/hi";
import { LiaFilePrescriptionSolid } from "react-icons/lia";
import { RxLightningBolt } from "react-icons/rx";
import { TbStar } from "react-icons/tb";

const benefits = [
  {
    title: "Professional Medical Team",
    description:
      "Our certified doctors and nurses ensure safe and effective treatment protocols.",
    icon: AiOutlineMedicineBox,
  },
  {
    title: "On-Demand Service",
    description:
      "We come to you – villa, hotel, or home. Available 24/7 across Bali.",
    icon: IoLocationOutline,
  },
  {
    title: "Premium Quality",
    description:
      "We use only medical-grade products and sterile equipment for every treatment.",
    icon: TbStar,
  },
  {
    title: "Customized Treatments",
    description:
      "Personalized IV formulas tailored to your specific health needs and goals.",
    icon: LiaFilePrescriptionSolid,
  },
  {
    title: "Wide Coverage",
    description: "Serving all major areas in Bali from Seminyak to Uluwatu.",
    icon: HiOutlineGlobe,
  },
  {
    title: "Fast Response",
    description: "Quick booking process and prompt arrival at your location.",
    icon: RxLightningBolt,
  },
];

export default function WhyInfusionBali() {
  return (
    <section id="why-us" className="py-18 bg-brand-green/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-section-heading text-text-primary">
              Why Choose Infusion Bali?
            </h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              We combine medical expertise with convenience to deliver the best
              IV therapy experience in Bali
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-sm bg-white p-8 hover:shadow-lg duration-300 rotate-0 sm:rotate-2 hover:rotate-0 transition-transform"
              >
                <div className="w-16 h-16 bg-brand-green flex items-center justify-center mb-6">
                  <benefit.icon className="size-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {benefit.title}
                </h3>
                <p className="text-body text-text-secondary">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
