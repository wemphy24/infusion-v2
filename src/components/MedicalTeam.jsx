import MedicalCard from "./ui/MedicalCard";

const doctors = [
  {
    name: "Dr. Made Wijaya",
    specialty: "Emergency Medicine",
    str: "STR.12345678",
    experience: "15+ years",
    image: "",
  },
  {
    name: "Dr. Ketut Sari",
    specialty: "Internal Medicine",
    str: "STR.23456789",
    experience: "12+ years",
    image: "",
  },
  {
    name: "Dr. Wayan Ardika",
    specialty: "Anesthesiologist",
    str: "STR.34567890",
    experience: "18+ years",
    image: "",
  },
  {
    name: "Dr. Luh Putri",
    specialty: "General Practitioner",
    str: "STR.45678901",
    experience: "8+ years",
    image: "",
  },
];

const nurses = [
  {
    name: "Ni Kadek Ayu",
    specialty: "IV Therapy Specialist",
    str: "STR.67890123",
    experience: "7+ years",
  },
  {
    name: "Putu Indah",
    specialty: "Critical Care",
    str: "STR.78901234",
    experience: "9+ years",
  },
  {
    name: "Ketut Devi",
    specialty: "Emergency Care",
    str: "STR.89012345",
    experience: "6+ years",
  },
  {
    name: "Made Sinta",
    specialty: "IV Therapy Specialist",
    str: "STR.90123456",
    experience: "5+ years",
  },
  {
    name: "Komang Rina",
    specialty: "Pediatric Care",
    str: "STR.01234567",
    experience: "8+ years",
  },
  {
    name: "Luh Melati",
    specialty: "Critical Care",
    str: "STR.12345679",
    experience: "10+ years",
  },
  {
    name: "Wayan Diah",
    specialty: "Emergency Care",
    str: "STR.23456780",
    experience: "4+ years",
  },
  {
    name: "Ayu Saraswati",
    specialty: "IV Therapy Specialist",
    str: "STR.34567891",
    experience: "6+ years",
  },
];

export default function MedicalTeam() {
  return (
    <section id="medical-team" className="py-18 bg-brand-green/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-section-heading text-text-primary">
              Our Medical Team
            </h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              Meet our certified doctors and nurses who deliver safe and
              professional IV therapy services across Bali
            </p>
          </div>

          {/* Doctors Section */}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {doctors.map((doctor, index) => (
              <MedicalCard key={index} person={doctor} type="doctor" />
            ))}
          </div>
        </div>

        {/* Nurses Section */}
        {/* <div>
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3">
              <svg
                className="w-8 h-8 text-brand-red"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <h3 className="text-2xl font-semibold text-text-primary">
                Our Nurses
              </h3>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nurses.map((nurse, index) => (
              <MedicalCard key={index} person={nurse} type="nurse" />
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
