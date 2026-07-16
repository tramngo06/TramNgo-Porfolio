"use client";

import { useState } from "react";

export default function ProjectCard({ project }: any) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* PROJECT CARD */}
      <div
        onClick={() => setOpen(true)}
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
        <h3 className="text-2xl font-semibold text-pink-300">
          {project.title}
        </h3>

        <p className="text-gray-300 mt-4">
          {project.technologies}
        </p>

        <p className="text-pink-300 mt-6 italic">
          Click to learn more →
        </p>
      </div>


      {/* POPUP */}
      {open && (
        <div
          className="
          fixed 
          inset-0 
          z-50 
          bg-black/80 
          backdrop-blur-sm 
          flex 
          items-center 
          justify-center 
          p-6
          "
        >

          <div
            className="
            relative
            bg-[#181020]
            rounded-3xl
            w-full
            max-w-5xl
            max-h-[90vh]
            overflow-y-auto
            p-10
            border
            border-pink-300/20
            shadow-2xl
            "
          >

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setOpen(false)}
              className="
              absolute
              top-6
              right-6
              w-8
              h-8
              rounded-full
              bg-pink-300
              text-black
              font-bold
              hover:bg-pink-400
              "
            >
              ✕
            </button>


            {/* TITLE */}
            <h2 className="text-3xl font-bold text-pink-300 mb-8">
              {project.title}
            </h2>


            {/* VIDEO */}
            {project.video && (
              <div
                className="
                aspect-video
                rounded-2xl
                overflow-hidden
                mb-10
                border
                border-pink-300/20
                "
              >

                <iframe
                  className="w-full h-full"
                  src={project.video}
                  title={project.title}
                  allowFullScreen
                />

              </div>
            )}



            {/* DESCRIPTION */}
            <div className="mb-8">

              <h3 className="text-xl font-semibold text-pink-300 mb-3">
                Description
              </h3>

              <p className="text-gray-300 leading-8">
                {project.description}
              </p>

            </div>



            {/* ROLE */}
            <div className="mb-8">

              <h3 className="text-xl font-semibold text-pink-300 mb-3">
                My Role
              </h3>

              <p className="text-gray-300 leading-8">
                {project.role}
              </p>

            </div>



            {/* TECHNOLOGIES */}
            <div className="mb-8">

              <h3 className="text-xl font-semibold text-pink-300 mb-3">
                Technologies
              </h3>

              <p className="text-gray-300">
                {project.technologies}
              </p>

            </div>



            {/* BUTTONS */}
            <div className="flex justify-between items-center mt-10">


              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                bg-pink-300
                text-black
                px-6
                py-3
                rounded-full
                hover:bg-pink-400
                transition
                "
              >
                View on GitHub
              </a>



              <button
                onClick={() => setOpen(false)}
                className="
                border
                border-pink-300
                text-pink-300
                px-6
                py-3
                rounded-full
                hover:bg-pink-300
                hover:text-black
                transition
                "
              >
                ← Back
              </button>


            </div>


          </div>


        </div>
      )}

    </>
  );
}