import { medicines } from "@/data/medicines";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function MedicineDetail({ params }: PageProps) {
  const { slug } = await params;

  const medicine = medicines.find(
    (m) => m.slug === slug
  );

  if (!medicine) {
    return (
      <div className="px-10 py-20 text-center">
        <h1 className="text-2xl font-semibold text-red-600">
          Medicine not found
        </h1>
      </div>
    );
  }

  return (
    <main className="px-6 md:px-20 py-16">
      <h1 className="text-4xl font-bold text-sky-700 mb-6">
        {medicine.name}
      </h1>

      <img
        src={medicine.image}
        alt={medicine.name}
        className="h-64 mb-6"
      />

      <p>
        <strong>Composition:</strong> {medicine.composition}
      </p>

      <p className="mt-4">
        <strong>Usage:</strong> {medicine.usage}
      </p>
    </main>
  );
}
