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
      "Manage data of 60+ clients in CRM platform, ensuring accurate records for subscriptions, billing, room reservations, event scheduling to support day-to-day business operations",
      "Standardized and validated customer records using Python to improve data quality and maintain customer data consistency",
      "Collaborate with supervisors on API-driven data workflows to validate user input and ensure customer record is accurately transferred into customer datasets",
      "Analyzed customer record by visualizing, identifying customer and business relationships using Python to support business, including a 30.4% month-over-month revenue increase by source",
      "Coordinate daily operation by managing membership and customer service, communications workflows to ensure efficiency of  business operations"
    ]
  },

  {
    date: "Jan 2024 - March 2025",
    title: "Spotify Music Researcher",
    company: "Knox College",
    location: "Galesburg, IL",
    description: [
      "Developed scalable Machine Learning recommendation pipelines processing over 1 million user interaction records to enhance user engagement by automatically suggest songs based on their preferences",
      "Performed exploratory data analysis data visualization to identify insights in artists, songs, and user preference",
      "Engineered content-based recommendation models using Python, pandas, and machine learning workflows to optimize user preference matching",

    ]
  }, 
  {
    date: "June2024-june2025",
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
          <h2 className="text-5xl tracking-[0.2em] font-bold">
            Experience
          </h2>

          <p className="text-gray-400 mt-5 text-3xl">
            My <span className="text-pink-300 italic">Journey</span>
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