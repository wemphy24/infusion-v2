"use client";

import Image from "next/image";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Immunity Boost",
    description:
      "Strengthen your immune system with Vitamin C, Zinc, and B-complex vitamins. Perfect for fighting fatigue and enhancing your body's natural defenses.",
    price: "IDR 1.500.000",
    duration: "45-60 min",
    icon: "infusion-1.webp",
  },
  {
    id: 2,
    name: "Hangover Cure",
    description:
      "Rapid relief from hangover symptoms. Hydrating fluids combined with electrolytes, anti-nausea medication, and vitamins to get you back on your feet.",
    price: "IDR 1.800.000",
    duration: "45-60 min",
    icon: "infusion-1.webp",
  },
  {
    id: 3,
    name: "Energy Booster",
    description:
      "Recharge your energy levels with B-vitamins, amino acids, and magnesium. Ideal for jet lag recovery or combating exhaustion from travel.",
    price: "IDR 1.600.000",
    duration: "45-60 min",
    icon: "infusion-1.webp",
  },
  {
    id: 4,
    name: "Beauty Glow",
    description:
      "Radiate from within with glutathione, Vitamin C, and biotin. Supports skin health, reduces pigmentation, and promotes hair and nail strength.",
    price: "IDR 2.000.000",
    duration: "60-75 min",
    icon: "infusion-1.webp",
  },
  {
    id: 5,
    name: "Hydration Plus",
    description:
      "Restore optimal hydration with electrolytes and minerals. Essential after sun exposure, intense activities, or feeling dehydrated.",
    price: "IDR 1.200.000",
    duration: "30-45 min",
    icon: "infusion-1.webp",
  },
  {
    id: 6,
    name: "Athletic Recovery",
    description:
      "Accelerate muscle recovery with amino acids, magnesium, and B-vitamins. Perfect after surfing, yoga, or workouts in Bali.",
    price: "IDR 1.800.000",
    duration: "60-75 min",
    icon: "infusion-1.webp",
  },
];

export default function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleBookNow = (productName) => {
    alert(`Booking ${productName} - Redirecting to booking form or WhatsApp`);
  };

  const handleSeeDetail = (product) => {
    setSelectedProduct(product);
  };

  return (
    <section id="products" className="py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-section-heading text-text-primary">
              Our IV Therapy Products
            </h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              Choose from our range of premium IV drip treatments, each
              formulated to address specific health needs
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="rounded-sm bg-white border border-bg-sand overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                {/* Product Image/Icon */}
                <Image
                  width={0}
                  height={0}
                  sizes="100vw"
                  alt={product.name}
                  src={`/assets/images/products/${product.icon}`}
                  className="w-full h-auto aspect-4/3 object-cover"
                ></Image>

                {/* Product Info */}
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-text-primary">
                      {product.name}
                    </h3>
                    <span className="text-caption-bold text-brand-green bg-brand-gray px-2 py-1">
                      {product.duration}
                    </span>
                  </div>

                  <p className="text-body text-text-secondary line-clamp-3">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-text-primary">
                      {product.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleBookNow(product.name)}
                      className="rounded-sm flex-1 px-4 py-3 bg-brand-green text-white text-button font-medium hover:opacity-90 transition-opacity duration-200"
                    >
                      Book Now
                    </button>
                    <button
                      onClick={() => handleSeeDetail(product)}
                      className="rounded-sm flex-1 px-4 py-3 bg-brand-gray text-black text-button font-medium hover:opacity-80 transition-opacity duration-200"
                    >
                      See Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-2xl font-semibold text-text-primary">
                  {selectedProduct.name}
                </h3>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-2 hover:bg-bg-sand rounded-full transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="bg-bg-fog rounded-2xl p-8 mb-6 flex items-center justify-center">
                <div className="text-brand-red">{selectedProduct.icon}</div>
              </div>

              <p className="text-body text-text-secondary mb-6">
                {selectedProduct.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-bg-sand rounded-2xl p-4">
                  <p className="text-caption text-text-secondary mb-1">
                    Duration
                  </p>
                  <p className="text-caption-bold text-text-primary">
                    {selectedProduct.duration}
                  </p>
                </div>
                <div className="bg-bg-sand rounded-2xl p-4">
                  <p className="text-caption text-text-secondary mb-1">Price</p>
                  <p className="text-caption-bold text-text-primary">
                    {selectedProduct.price}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  handleBookNow(selectedProduct.name);
                  setSelectedProduct(null);
                }}
                className="w-full px-6 py-4 bg-brand-red text-black rounded-2xl text-button font-medium hover:opacity-90 transition-opacity duration-200"
              >
                Book {selectedProduct.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
