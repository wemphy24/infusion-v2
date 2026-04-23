export const companyInformationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://www.balilegalpartner.com/#organization",
      name: "Bali Legal Partner",
      legalName: "PT. Bali Legal Partner",
      url: "https://www.balilegalpartner.com",
      logo: "https://www.balilegalpartner.com/images/logo.png",
      image:
        "https://www.balilegalpartner.com/images/og/company-formation-og.png",
      telephone: "+62-XXX-XXXX-XXXX", // Matthieu provides
      email: "info@balilegalpartner.com",
      priceRange: "IDR 30.000.000",
      address: {
        "@type": "PostalAddress",
        streetAddress: "XXXX", // Matthieu provides full registered address
        addressLocality: "Denpasar",
        addressRegion: "Bali",
        postalCode: "XXXXX", // Matthieu provides
        addressCountry: "ID",
      },
      areaServed: { "@type": "Country", name: "Indonesia" },
      identifier: [
        { "@type": "PropertyValue", propertyID: "AHU", value: "AHU-0092108" },
        { "@type": "PropertyValue", propertyID: "NIB", value: "0412230005881" },
        {
          "@type": "PropertyValue",
          propertyID: "KADIN",
          value: "240730-083119911",
        },
      ],
      sameAs: [
        "https://www.instagram.com/balilegalpartner",
        "https://www.linkedin.com/company/balilegalpartner",
        "https://www.facebook.com/balilegalpartner",
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.balilegalpartner.com/company-formation#service",
      serviceType: "PT PMA Company Formation",
      name: "PT PMA Company Formation in Bali",
      description:
        "End-to-end registration of a Perseroan Terbatas Penanaman Modal Asing (foreign-owned Indonesian company) including AHU approval, NIB via OSS-RBA, tax ID (NPWP), notarial deeds, and registered office address.",
      provider: { "@id": "https://www.balilegalpartner.com/#organization" },
      areaServed: { "@type": "Country", name: "Indonesia" },
      offers: {
        "@type": "Offer",
        price: "30000000",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
        description:
          "Fixed fee, payable only upon delivery of AHU decree, NIB, and tax ID.",
        url: "https://www.balilegalpartner.com/company-formation",
      },
    },
  ],
};
