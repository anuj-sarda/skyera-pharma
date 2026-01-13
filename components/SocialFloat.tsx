"use client";

import { FaLinkedin, FaTwitter, FaGlobe } from "react-icons/fa";

export default function SocialFloat() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a
        href="https://linkedin.com"
        target="_blank"
        className="bg-blue-700 p-3 rounded-full text-white hover:scale-110 transition"
      >
        <FaLinkedin size={20} />
      </a>

      <a
        href="https://twitter.com"
        target="_blank"
        className="bg-sky-500 p-3 rounded-full text-white hover:scale-110 transition"
      >
        <FaTwitter size={20} />
      </a>

      <a
        href="https://skyera.com"
        target="_blank"
        className="bg-green-600 p-3 rounded-full text-white hover:scale-110 transition"
      >
        <FaGlobe size={20} />
      </a>
    </div>
  );
}
