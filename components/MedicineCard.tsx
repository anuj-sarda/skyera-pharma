import Link from "next/link";

export default function MedicineCard({ medicine }: any) {
  return (
    <Link href={`/medicines/${medicine.slug}`}>
      <div className="border rounded-xl p-6 shadow hover:shadow-xl transition cursor-pointer">
        <img
          src={medicine.image}
          alt={medicine.name}
          className="h-40 w-full object-contain mb-4"
        />
        <h2 className="text-xl font-semibold">{medicine.name}</h2>
        <p className="text-gray-600 mt-2">
          {medicine.shortDescription}
        </p>
      </div>
    </Link>
  );
}
