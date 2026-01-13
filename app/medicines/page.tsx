import { medicines } from "@/data/medicines";
import MedicineCard from "@/components/MedicineCard";

export default function MedicinesPage() {
  return (
    <main className="px-6 md:px-20 py-16">
      <h1 className="text-4xl font-bold mb-10 text-sky-700">
        Our Medicines
      </h1>

      <div className="grid md:grid-cols-3 gap-10">
        {medicines.map((med) => (
          <MedicineCard key={med.slug} medicine={med} />
        ))}
      </div>
    </main>
  );
}
