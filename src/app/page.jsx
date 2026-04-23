// import Navbar from "@/components/Navbar";
// import Hero from "@/components/Hero";
// import WhyInfusionBali from "@/components/WhyInfusionBali";
// import ProductList from "@/components/ProductList";
// import CoverageArea from "@/components/CoverageArea";
// import MedicalTeam from "@/components/MedicalTeam";
// import ClinicLocation from "@/components/ClinicLocation";
// import FAQ from "@/components/FAQ";
// import FinalCTA from "@/components/FinalCTA";
// import Footer from "@/components/Footer";
// import Banner from "@/components/Banner";

import { redirect } from "next/navigation";

export default function Home() {
  // return (
  //   <main className="min-h-screen">
  //     <Navbar />
  //     <Hero />
  //     <WhyInfusionBali />
  //     <ProductList />
  //     <CoverageArea />
  //     <Banner />
  //     <MedicalTeam />
  //     <ClinicLocation />
  //     <FAQ />
  //     <FinalCTA />
  //     <Footer />
  //   </main>
  // );
  redirect("/company-formation");
}
