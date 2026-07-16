import Image from "next/image";
export default function EducationsCard({ education }: any) {
  return (
    <div
      className="
        cursor-pointer
        rounded-3xl
        border
        border-pink-300/20
        bg-white/5
        backdrop-blur-md
        p-8
        hover:border-pink-300
        hover:-translate-y-2
        transition
        duration-300
      "
    >
      <Image 
      src={education.logo}
      alt={education.school}
      width={140}
      height={140}
      className="object-contain"/>

      <p className="mt-4 text-gray-500 italic">
        {education.date}
      </p>
      <p className="mt-4 text-gray text-3xl">
        {education.school}
      </p>
      <p className="mt-4 text-gray-500 italic">
        {education.location}
      </p>
      <p className="mt-4 text-pink-300">
        {education.major}
      </p>
    </div>
  );
}