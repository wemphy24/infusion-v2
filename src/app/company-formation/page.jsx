import Hero from "@/components/blp/Hero";
import Explainer from "@/components/blp/Explainer";
import TrustStrip from "@/components/blp/TrustStrip";
import Guarantee from "@/components/blp/Guarantee";
import Process from "@/components/blp/Process";
import Pricing from "@/components/blp/Pricing";
import Included from "@/components/blp/Included";
import Faq from "@/components/blp/Faq";
import Team from "@/components/blp/Team";
import Testimonial from "@/components/blp/Testimonial";
import FinalCta from "@/components/blp/FinalCta";
import Footer from "@/components/blp/Footer";
import { companyInformationSchema } from "../schema";
import TopBar from "@/components/blp/TopBar";
import Navbar from "@/components/blp/Navbar";

export const metadata = {
  title: "PT PMA Company Formation in Bali — 7 Days",
  description:
    "Register your PT PMA in Bali in 7 days with a licensed Indonesian law firm. Pay only when your company is delivered. Free consultation.",
  alternates: {
    canonical: "/company-formation",
  },
  openGraph: {
    title: "PT PMA Company Formation in Bali — 7 Days",
    description:
      "Register your PT PMA in Bali in 7 days. Pay only when your company is delivered. Free consultation.",
    url: "https://www.balilegalpartner.com/company-formation",
    siteName: "Bali Legal Partner",
    images: [
      {
        url: "/images/og/company-formation-og.png",
        width: 1200,
        height: 630,
        alt: "Bali Legal Partner — PT PMA company formation service",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PT PMA Company Formation in Bali — 7 Days",
    description:
      "Register your PT PMA in Bali in 7 days. Pay only when your company is delivered.",
    images: ["/images/og/company-formation-og.png"],
  },
};

export default async function CompanyFormation() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(companyInformationSchema),
        }}
      />
      <TopBar />
      <Navbar />
      <Hero />
      <TrustStrip />
      <Guarantee />
      <Process />
      <Pricing />
      <Included />
      <Explainer />
      <Faq />
      <Team />
      <Testimonial />
      <FinalCta />
      <Footer />
    </>
  );
}
