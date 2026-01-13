import SectionTitle from "@/components/SectionTitle";

export default function HomePage() {
  return (
    <main className="px-6 md:px-20 py-16">
      <section className="text-center mb-20">
        <h1 className="text-5xl font-bold text-sky-700 mb-6">
          SKYERA Pharmaceuticals
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Innovating healthcare through science, integrity, and compassion.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-10">
        <div className="p-8 shadow-lg rounded-xl hover:scale-105 transition">
          <SectionTitle title="Our Mission" />
          <p>
            To deliver high-quality pharmaceutical products that enhance lives
            and build trust globally.
          </p>
        </div>

        <div className="p-8 shadow-lg rounded-xl hover:scale-105 transition">
          <SectionTitle title="Our Vision" />
          <p>
            To become a globally recognized pharmaceutical company driven by
            innovation and ethics.
          </p>
        </div>

        <div className="p-8 shadow-lg rounded-xl hover:scale-105 transition">
          <SectionTitle title="Our Values" />
          <p>
            Integrity, Quality, Innovation, Patient-first approach, and
            Sustainability.
          </p>
        </div>
      </section>
    </main>
  );
}
