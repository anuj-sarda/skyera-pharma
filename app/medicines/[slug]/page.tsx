import { medicines } from "@/data/medicines";

export default function MedicineDetail({
  params,
}: {
  params: { slug: string };
}) {
  const medicine = medicines.find((m) => m.slug === params.slug);

  if (!medicine) return <p>Medicine not found</p>;

  return (
    <main className="px-6 md:px-20 py-16">
      <h1 className="text-4xl font-bold text-sky-700 mb-6">
        {medicine.name}
      </h1>

      <img
        src={medicine.image}
        className="h-64 mb-6"
        alt={medicine.name}
      />

      <p><strong>Composition:</strong> {medicine.composition}</p>
      <p className="mt-4"><strong>Usage:</strong> {medicine.usage}</p>

      <p className="mt-6 text-gray-600">
        *This information is for educational purposes only.
      </p>
    </main>
  );
}
