import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialFloat from "@/components/SocialFloat";

export const metadata = {
  title: "SKYERA Pharmaceuticals | Innovating Healthcare",
  description:
    "SKYERA Pharmaceuticals is committed to quality, innovation, and trust in healthcare solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <Navbar />
        {children}
        <Footer />
        <SocialFloat />
      </body>
    </html>
  );
}
