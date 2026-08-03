import ExperienceItems from "./ExperienceItems";
import { Playfair_Display } from "next/font/google";
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});


const experiences = [
  {
    date: "June 2024 - Present",
    title: "Data Operations Student Assistant",
    company: "Innovate Springfield",
    location: "Springfield, IL",
    description: [
      "Oversaw 60+ clients records, achieving a 30.4% revenue increase month-to-month through effective memberships, billings, events, and reservations",
      "Developed Python-based data cleaning and validation (Pandas, Numpy, PowerBi dashboard) to standardize 23 customer attributes, reduced processing time by 96% (10 hours → 20 minutes)",
      "Coordinate daily workspace and event operations, maintaining relationships and networks with 57+ companies and organizations",
    ]
  },

  {
    date: "Jan 2024 - March 2025",
    title: "Machine Learning Recommendation Systems Researcher",
    company: "Knox College",
    location: "Galesburg, IL",
    description: [
      "Built an ML analytics + eval pipelines (Pandas, Top-K rankings) that automates recommendation workflow across 1 million user records and 6 million tracks, reducing processing time from 1 hour to 8 minutes",
      "Performed EDA using Python to identify and uncover user listening patterns and music trends from 66 millions + songs, saving 99% analyzing time of human analyzing",
      "Conducted user evaluation sessions and tested 5 participants, receiving 80% acceptance rate based on playlist preference feedback",

    ]
  }, 
  {
    date: "June 2024 -June 2025",
    title: "Stastic/Mathematics Teaching Assistant",
    company: "Knox College",
    location: "Galesburg, IL",
    description: [
      "Mentored 40+ students in programming and data analysis through hands-on lab guidance",
      "Managed and graded 200+ assignments by using detailed rubrics to enhance learning",
      "Held weekly office hours for 40+ students by offering personalized feedback to boost performance, contributing to a 16% improvement in class average performance from C to B+.",
      "Designed Excel dashboards to track student performance and support teaching outcomes"
    ]
  }, 
  {
    date: "Jan 2024 - March 2025",
    title: "Fitness Center Front-Desk",
    company: "Knox College",
    location: "Galesburg, IL",
    description: [
      "Served as the primary front desk representative, greeting visitors, answering inquiries, and providing professional customer service to students, faculty, and guests",
      "Maintained accurate records by managing equipment check-outs, verifying student identification, and documenting facility usage in accordance with established procedures",
      "Performed daily operations, organized supplies, monitored compliance with facility policies, and helped maintain a safe, clean, and efficient environment"
    ]
  }, 
];

export default function Experience() {
  return (
    <section
      id="experiences"
      className="min-h-screen bg-gradient-to-b from-[#12081f] to-black text-white px-20 py-32"
    >
      <div className="max-w-6xl mx-auto">

        <div className="mb-16">
          <h2 className="text-5xl tracking-[0.2em] text-center font-bold">
            Experiences
          </h2>

          <p className="text-gray-400 mt-5 text-3xl">
            My Productive <span className="text-pink-300 italic">Career</span>
          </p>
        </div>

        {experiences.map((experience, index) => (
          <ExperienceItems
            key={index}
            experience={experience}
            isLast={index === experiences.length - 1}
          />
        ))}

      </div>
    </section>
  );
}