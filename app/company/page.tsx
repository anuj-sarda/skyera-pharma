import { team } from "@/data/company";

export default function CompanyPage() {
  return (
    <main className="px-6 md:px-20 py-16">
      <h1 className="text-4xl font-bold text-sky-700 mb-10">
        Company Leadership
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        {team.map((member) => (
          <div
            key={member.name}
            className="p-8 shadow-lg rounded-xl"
          >
            <h2 className="text-2xl font-semibold">{member.name}</h2>
            <p className="text-sky-600 mb-4">{member.role}</p>
            <p className="text-gray-700 italic">
              “{member.message}”
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
