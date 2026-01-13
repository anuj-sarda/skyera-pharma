import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow">
      <h1 className="text-xl font-bold text-sky-700">
        SKYERA
      </h1>

      <div className="flex gap-6">
        <Link href="/" className="hover:text-sky-600">
          Home
        </Link>
        <Link href="/medicines" className="hover:text-sky-600">
          Medicines
        </Link>
        <Link href="/company" className="hover:text-sky-600">
          Company
        </Link>
      </div>
    </nav>
  );
}
