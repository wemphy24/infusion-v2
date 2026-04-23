import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-white pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-display-hero text-text-primary mb-6">
              <span className="text-brand-green">Premium IV Drip </span>
              Therapy in Bali
            </h1>
            <p className="text-body text-text-secondary mb-8 max-w-lg">
              Experience the ultimate wellness boost with our professional
              infusion therapy services. Our certified medical team delivers
              personalized IV treatments directly to your location across Bali,
              helping you feel revitalized and refreshed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#products"
                className="rounded-sm inline-flex items-center justify-center px-8 py-4 bg-brand-green text-white text-button font-medium hover:opacity-90 transition-opacity duration-200"
              >
                Book Now
              </a>
              <a
                href="#products"
                className="rounded-sm inline-flex items-center justify-center px-8 py-4 bg-brand-gray text-black text-button font-medium hover:opacity-80 transition-opacity duration-200"
              >
                View Products
              </a>
            </div>

            {/* Trust badges */}
            {/* <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-semibold text-brand-red">5000+</p>
                <p className="text-caption text-text-secondary mt-1">
                  Happy Patients
                </p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-brand-red">24/7</p>
                <p className="text-caption text-text-secondary mt-1">
                  Service Available
                </p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-brand-red">100%</p>
                <p className="text-caption text-text-secondary mt-1">
                  Certified Team
                </p>
              </div>
            </div> */}
          </div>

          {/* Right Image */}
          <div className="order-1 lg:order-2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-brand-gray transform rotate-2 group-hover:rotate-0 transition-all" />
              <div className="relative bg-white overflow-hidden aspect-3/2 rotate-2 group-hover:rotate-0 transition-all">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src="/assets/images/hero-image.webp"
                    alt="patients get infusion bali theraphy"
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-full h-auto"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
