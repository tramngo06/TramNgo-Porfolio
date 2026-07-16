"use client";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experiences from "@/components/Experiences";
import Educations from "@/components/Educations";
import Contact from "@/components/Contact";

import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-black via-[#12081f] to-[#1d1028] flex items-center justify-center px-20">

        {/* Container: holds picture + text */}
        <div className="flex items-center gap-20">

          {/* LEFT SIDE: Profile Picture */}
          <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg shadow-pink-300/30">

            <img
              src="profile.PNG"
              alt="Tram Ngo"
              className="w-full h-full object-cover"
            />

          </div>


          {/* RIGHT SIDE: Text Content */}
          <section className="text-left">

            <h1 className={`${playfair.className} text-7xl font-bold text-white`}>
              Tram Ngo
            </h1>

            <h2 className="mt-4 text-2xl text-pink-200">
              AI / ML Engineer & Data Scientist
            </h2>

            <p className="mt-6 max-w-xl text-gray-300">
              Building intelligent systems through machine learning,
              data analytics, and creative technology.
              Passionate about AI/ML, recommender systems, and
              solving real-world problems with data.
              <br />
              Want to connect and learn more about me? Let's do it!
            </p>


            {/* Buttons */}
            <div className="mt-8 flex gap-4">

              <button 
              onClick={() => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
              className="px-6 py-3 rounded-full bg-pink-300 text-white hover:bg-pink-400">
                View Projects
              </button>

              <button 
              onClick={() => window.open("DS Resume - Google Docs.pdf", "_blank")}
              className="px-6 py-3 rounded-full border border-pink-300 text-pink-400 hover:bg-pink-50">
                Download Resume
              </button>

            </div>

          </section>

        </div>

      </main>

     {/* Here are where we put each section */}.
      <About/>
      <Projects/>
      <Experiences/>
      <Educations/>
      <Contact/>


    </>
  );
}
