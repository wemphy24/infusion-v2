import { LuClock3 } from "react-icons/lu";
import { HiOutlineGlobe } from "react-icons/hi";
import { RxLightningBolt } from "react-icons/rx";
import { GrCertificate } from "react-icons/gr";

export default function Banner() {
  return (
    <div className="py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-sm bg-brand-green backdrop-blur-sm p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col gap-2 items-center">
              <LuClock3 className="size-10 text-white" />

              <h4 className="text-lg font-semibold text-white">
                24/7 Availability
              </h4>
              <p className="text-caption text-white">
                Book anytime, day or night
              </p>
            </div>
            <div className="flex flex-col gap-2 items-center">
              <HiOutlineGlobe className="size-10 text-white" />

              <h4 className="text-lg font-semibold text-white">
                Island-Wide Coverage
              </h4>
              <p className="text-caption text-white">
                From north to south Bali
              </p>
            </div>
            <div className="flex flex-col gap-2 items-center">
              <RxLightningBolt className="size-10 text-white" />
              <h4 className="text-lg font-semibold text-white">
                Fast Response
              </h4>
              <p className="text-caption text-white">
                Quick arrival at your location
              </p>
            </div>
            <div className="flex flex-col gap-2 items-center">
              <GrCertificate className="size-10 text-white" />
              <h4 className="text-lg font-semibold text-white">
                Certified Trusted
              </h4>
              <p className="text-caption text-white">
                Have a certification trust
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
