import Image from "next/image";

const teams = [
  {
    slug: "kumar",
    name: "Kumar Abishek",
    title: "Director",
    credentials: "S.H. · Bar No. XXXXX",
    yearsPractising: 12,
    specialization:
      "Foreign investment structures, KBLI advisory, corporate governance",
    photo: "/assets/kumar.jpg",
  },
  {
    slug: "matthiue",
    name: "Mathhieu Cavalie",
    title: "Executive Director",
    credentials: "S.H. · Bar No. XXXXX",
    yearsPractising: 12,
    specialization:
      "Foreign investment structures, KBLI advisory, corporate governance",
    photo: "/assets/matthiue.jpg",
  },
  {
    slug: "ninda",
    name: "Ni Putu Ninda Aryanti",
    title: "Consultant",
    credentials: "S.H. · Bar No. XXXXX",
    yearsPractising: 12,
    specialization:
      "Foreign investment structures, KBLI advisory, corporate governance",
    photo: "/assets/ninda.jpg",
  },
  {
    slug: "bayu",
    name: "Bayu Pramana, S.H.",
    title: "Legal Expert",
    credentials: "S.H. · Bar No. XXXXX",
    yearsPractising: 12,
    specialization:
      "Foreign investment structures, KBLI advisory, corporate governance",
    photo: "/assets/bayu.jpg",
  },
  {
    slug: "gyan",
    name: "Gyan",
    title: "Business & Investment Expert",
    credentials: "S.H. · Bar No. XXXXX",
    yearsPractising: 12,
    specialization:
      "Foreign investment structures, KBLI advisory, corporate governance",
    photo: "/assets/gyan.jpg",
  },
  {
    slug: "maria",
    name: "Maria Fransiska",
    title: "Consultant",
    credentials: "S.H. · Bar No. XXXXX",
    yearsPractising: 12,
    specialization:
      "Foreign investment structures, KBLI advisory, corporate governance",
    photo: "/assets/maria.jpg",
  },
  {
    slug: "komang",
    name: "Komang",
    title: "Documentation Manager",
    credentials: "S.H. · Bar No. XXXXX",
    yearsPractising: 12,
    specialization:
      "Foreign investment structures, KBLI advisory, corporate governance",
    photo: "/assets/komang.jpg",
  },
];

export default function Team() {
  return (
    <section
      aria-labelledby="team-heading"
      className="bg-paper-stone px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2
              id="team-heading"
              className="text-2xl font-medium italic text-ink"
            >
              The Legal Team Handling Your PT PMA
            </h2>
            <p className="text-text-secondary">
              Indonesian lawyers and a registered notary. You'll work with the
              same people from consultation through delivery.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {teams.map((team, index) => (
              <div key={index} className="flex flex-col gap-2">
                <Image
                  src={team.photo}
                  alt={`${team.name}, ${team.title} at Bali Legal Partner`}
                  width={0}
                  height={0}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-40 sm:h-60 object-cover rounded-lg"
                  loading="lazy"
                />
                <h3 className="text-ink">{team.name}</h3>
                <p className="text-text-primary font-medium">{team.title}</p>
                {/* <p className="font-mono text-sm text-text-secondary">
                  {team.credentials}
                </p> */}
                {/* <p className="text-sm text-text-secondary">
                  {team.specialization}
                </p> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
