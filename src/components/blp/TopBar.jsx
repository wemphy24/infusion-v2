import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { AiFillInstagram } from "react-icons/ai";
import { IoLogoLinkedin } from "react-icons/io";
import Link from "next/link";

export default function TopBar() {
  return (
    <section className="hidden md:block bg-ink">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-6 text-white">
            <div className="flex items-center gap-2">
              <FaLocationDot className="size-6" />
              <span className="text-sm">Bali, Indonesia</span>
            </div>

            <div className="flex items-center gap-2">
              <MdEmail className="size-6" />
              <span className="text-sm">balilegalpartner@gmail.com</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link href="#">
              <AiFillInstagram className="size-6 text-white" />
            </Link>
            <Link href="#">
              <IoLogoLinkedin className="size-6 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
