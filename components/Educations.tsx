import { Playfair_Display } from "next/font/google";
import EducationsCard from "./EducationsCard";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});

const educations = [
  {
    logo: "UISLogo.jpeg",
    date: "August 2025 - May 2027",
    school: "University Of Illinois Springfield",
    location:"Springfield, IL",
    major: "Master's Degree in Data Analytics",
  },
  {
    logo: "KnoxLogo.png",
    date: "September 2021 - June 2025",
    school: "Knox College",
    location:"Galesburg,IL",
    major: "Bachelor's of Arts Degree in Data Science & Mathematics",

  }
];

export default function Educations() {
  return (
    <section
      id="education"
      className="min-h-screen bg-gradient-to-b from-black to-[#12081f] text-white px-20 py-32"
    >
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="mb-16">

          <h2 className="text-5xl tracking-[0.2em] font-bold text-center">
            Educations
          </h2>

          <p className="text-gray-300 mt-5 text-2xl">
            My Journey of{" "}
            <span className={`${playfair.className} text-4xl text-pink-300`}>
              Academia
            </span>
          </p>

        </div>

        {/* EDUCATION GRID */}
        <div className="grid md:grid-cols-2 gap-8">
          {educations.map((education, index) => (
            <EducationsCard
              key={index}
              education={education}
            />
          ))}
        </div>

      </div>
    </section>
  );
}