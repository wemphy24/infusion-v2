import { IoLocationOutline } from "react-icons/io5";
import { LuClock3 } from "react-icons/lu";

const coverageAreas = [
  { name: "Seminyak", description: "Popular beach resort area" },
  { name: "Canggu", description: "Trendy coastal destination" },
  { name: "Legian", description: "Vibrant nightlife area" },
  { name: "Uluwatu", description: "Stunning cliffside beaches" },
  { name: "Kuta", description: "Famous surfing beach" },
  { name: "Ubud", description: "Cultural heart of Bali" },
  { name: "Pererenan", description: "Peaceful coastal village" },
  { name: "Nusa Dua", description: "Luxury resort enclave" },
  { name: "Umalas", description: "Serene rice field views" },
  { name: "Sanur", description: "Tranquil beach town" },
  { name: "Kerobokan", description: "Convenient central location" },
  { name: "Denpasar", description: "Bali's capital city" },
];

export default function CoverageArea() {
  return (
    <section id="coverage" className="py-18 bg-brand-green/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-section-heading">Service Coverage Area</h2>
            <p className="text-body text-text-muted max-w-2xl mx-auto">
              We bring our premium IV therapy services to these locations across
              Bali. Our mobile team can come to your villa, hotel, or home.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {coverageAreas.map((area, index) => (
              <div
                key={index}
                className="rounded-sm bg-white backdrop-blur-sm p-6 border border-bg-sand"
              >
                <div className="flex items-start space-x-4">
                  <div className="rounded-sm shrink-0 w-12 h-12 bg-brand-green flex items-center justify-center">
                    <IoLocationOutline className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{area.name}</h3>
                    <p className="text-caption text-text-muted">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          {/* <div className="bg-brand-green backdrop-blur-sm p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-white flex items-center justify-center mx-auto mb-4">
                  <LuClock3 className="size-6 text-brand-green" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  24/7 Availability
                </h4>
                <p className="text-caption text-white">
                  Book anytime, day or night
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-white flex items-center justify-center mx-auto mb-4">
                  <LuClock3 className="size-6 text-brand-green" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  Island-Wide Coverage
                </h4>
                <p className="text-caption text-white">
                  From north to south Bali
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-white flex items-center justify-center mx-auto mb-4">
                  <LuClock3 className="size-6 text-brand-green" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  Fast Response
                </h4>
                <p className="text-caption text-white">
                  Quick arrival at your location
                </p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
