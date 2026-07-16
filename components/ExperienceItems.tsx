type Experience = {
  date: string;
  title: string;
  company: string;
  location: string;
  description: string[];
};

type Props = {
  experience: Experience;
  isLast: boolean;
};

export default function ExperienceItem({ experience, isLast }: Props) {
  return (
    <>
      <div className="grid grid-cols-[220px_40px_1fr] gap-5 py-10">

        {/* Date */}
        <div className="text-pink-300 text-lg text-right leading-8">
          {experience.date}
        </div>

        {/* Timeline */}
        <div className="relative flex justify-center">
          <div className="w-px h-full bg-pink-300/40"></div>

          <div className="absolute top-2 w-3 h-3 rounded-full bg-pink-300"></div>
        </div>

        {/* Details */}
        <div>
          <h3 className="text-2xl font-semibold">
            {experience.title}
          </h3>

          <p className="text-pink-200 mt-2">
            {experience.company}
          </p>

          <p className="text-gray-400">
            {experience.location}
          </p>

          <ul className="mt-5 text-gray-300 space-y-3 list-disc list-inside">
            {experience.description.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

      </div>

      {!isLast && (
        <div className="border-b border-pink-300/20"></div>
      )}
    </>
  );
}