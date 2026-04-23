"use client";

import { useState } from "react";
import { IoLocationOutline } from "react-icons/io5";

const clinicLocations = [
  {
    id: "seminyak",
    name: "Seminyak Clinic",
    address:
      "Jl. Raya Legian No.369, Legian, Kec. Kuta, Kabupaten Badung, Bali 80361",
    phone: "+62 812 3456 7890",
    hours: "Mon-Sun: 08:00 - 22:00",
    coordinates: { lat: -8.70761645624859, lng: 115.17227096137887 },
  },
  {
    id: "canggu",
    name: "Canggu Clinic",
    address: "Jl. Batu Bolong No. 88, Canggu, Bali 80361",
    phone: "+62 812 3456 7891",
    hours: "Mon-Sun: 08:00 - 22:00",
    coordinates: { lat: -8.6369, lng: 115.1209 },
  },
  {
    id: "uluwatu",
    name: "Uluwatu Clinic",
    address: "Jl. Pantai Bingin No. 12, Uluwatu, Bali 80364",
    phone: "+62 812 3456 7892",
    hours: "Mon-Sun: 08:00 - 20:00",
    coordinates: { lat: -8.8309, lng: 115.0869 },
  },
  {
    id: "ubud",
    name: "Ubud Clinic",
    address: "Jl. Raya Ubud No. 45, Ubud, Bali 80571",
    phone: "+62 812 3456 7893",
    hours: "Mon-Sun: 08:00 - 21:00",
    coordinates: { lat: -8.5069, lng: 115.2625 },
  },
];

export default function ClinicLocation() {
  const [selectedLocation, setSelectedLocation] = useState(clinicLocations[0]);

  return (
    <section id="locations" className="py-18 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-section-heading text-text-primary">
              Our Clinic Locations
            </h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              Visit our clinics or we can come to you. Choose a location to view
              details and get directions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Location Selector */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-text-primary">
                Select a Location
              </h3>

              {clinicLocations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => setSelectedLocation(location)}
                  className={`rounded-sm w-full text-left p-6 transition-all duration-300 ${
                    selectedLocation.id === location.id
                      ? "bg-brand-green text-white"
                      : "bg-brand-gray text-text-primary hover:opacity-80"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4
                        className={`text-lg font-semibold mb-2 ${
                          selectedLocation.id === location.id
                            ? "text-white"
                            : "text-text-primary"
                        }`}
                      >
                        {location.name}
                      </h4>
                      <p
                        className={`text-body mb-1 ${
                          selectedLocation.id === location.id
                            ? "text-white/90"
                            : "text-text-secondary"
                        }`}
                      >
                        {location.address}
                      </p>
                      <p
                        className={`text-caption mb-1 ${
                          selectedLocation.id === location.id
                            ? "text-white/80"
                            : "text-text-muted"
                        }`}
                      >
                        {location.phone}
                      </p>
                      <p
                        className={`text-caption ${
                          selectedLocation.id === location.id
                            ? "text-white/80"
                            : "text-text-muted"
                        }`}
                      >
                        {location.hours}
                      </p>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ml-4 ${
                        selectedLocation.id === location.id
                          ? "bg-white"
                          : "bg-brand-green"
                      }`}
                    >
                      {selectedLocation.id === location.id && (
                        <svg
                          className="w-4 h-4 text-brand-green"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Map Preview */}
            <div className="rounded-sm bg-brand-gray overflow-hidden">
              <div className="aspect-square w-full">
                <iframe
                  src={`https://www.google.com/maps?q=${selectedLocation.coordinates.lat},${selectedLocation.coordinates.lng}&z=15&output=embed`}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${selectedLocation.name} map`}
                />
              </div>

              {/* Get Directions Button */}
              <div className="p-6">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.coordinates.lat},${selectedLocation.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm flex items-center justify-center gap-2 w-full px-6 py-4 bg-brand-green text-white text-button font-medium hover:opacity-90 transition-opacity duration-200"
                >
                  <IoLocationOutline className="size-6" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        {/* <div className="mt-16 bg-bg-sand rounded-3xl p-8">
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="shrink-0 w-12 h-12 bg-brand-red rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-text-primary mb-2">
                  Home Service Available
                </h4>
                <p className="text-body text-text-secondary">
                  Can\'t make it to our clinic? We can come to you anywhere in
                  Bali.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-red rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-text-primary mb-2">
                  Call for Appointment
                </h4>
                <p className="text-body text-text-secondary">
                  Schedule your visit or home service by calling our team
                  directly.
                </p>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
