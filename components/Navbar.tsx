"use client"
import Link from "next/link";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});


export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-pink-100/80 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className={`${playfair.className} text-3xl font-bold text-white`}>
          Tram Ngo
        </h1>

        <div className="flex gap-6 text-gray-700">
          <a href="#about" className="hover:text-pink-400">
            About
          </a>

          <a href="#projects" className="hover:text-pink-400">
            Projects
          </a>

          <a href="#experiences" className="hover:text-pink-400">
            Experiences
          </a>

          <a href="#education" className="hover:text-pink-400">
            Education
          </a>

          <a href="#contact" className="hover:text-pink-400">
            Contact
          </a>
        </div>

      </div>
    </nav>
  );
}