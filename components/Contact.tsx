"use client";

import Image from "next/image";
import { useState } from "react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setStatus("Sending...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent successfully!");

        setFormData({
          firstName: "",
          lastName: "",
          company: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center px-10 py-20"
    >
      {/* Section Title */}
      <h1 className="text-5xl tracking-[0.2em] font-bold mt-4">
        Contact
      </h1>

      {/* Main Card */}
      <div className="mt-5 w-full max-w-7xl border border-pink-300">
        <div className="grid md:grid-cols-2">

          {/* Left Image */}
          <div className="relative h-[700px] border-r border-pink-300">
            <Image
              src="/profile.PNG"
              alt="Contact"
              fill
              className="object-cover"
            />
          </div>


          {/* Right Section */}
          <div className="flex flex-col">

            {/* Form Area */}
            <div className="flex-1 border-b border-pink-300 flex items-center justify-center p-10">

              <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg space-y-4"
              >

                <h3
                  className={`${playfair.className} text-4xl text-pink-300 text-center mb-6`}
                >
                  Contact Me
                </h3>


                {/* First + Last Name */}
                <div className="grid grid-cols-2 gap-4">

                  <input
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        firstName: e.target.value,
                      })
                    }
                    className="bg-transparent border border-pink-300 p-3 text-white"
                    required
                  />


                  <input
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        lastName: e.target.value,
                      })
                    }
                    className="bg-transparent border border-pink-300 p-3 text-white"
                    required
                  />

                </div>


                {/* Company */}
                <input
                  placeholder="Company"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      company: e.target.value,
                    })
                  }
                  className="w-full bg-transparent border border-pink-300 p-3 text-white"
                />


                {/* Email */}
                <input
                  placeholder="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="w-full bg-transparent border border-pink-300 p-3 text-white"
                  required
                />


                {/* Subject */}
                <input
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      subject: e.target.value,
                    })
                  }
                  className="w-full bg-transparent border border-pink-300 p-3 text-white"
                  required
                />


                {/* Message */}
                <textarea
                  placeholder="Message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  className="w-full bg-transparent border border-pink-300 p-3 text-white"
                  required
                />


                {/* Button */}
                <button
                  type="submit"
                  className="w-full border border-pink-300 py-3 text-pink-300 hover:bg-pink-300 hover:text-black transition"
                >
                  Send Message
                </button>


                {/* Status Message */}
                {status && (
                  <p className="text-center text-pink-300 mt-3">
                    {status}
                  </p>
                )}

              </form>

            </div>


            {/* Bottom Contact Info */}
            <div className="h-64 flex items-center justify-center">

              <div className="space-y-4">
                <p>
                  <a
                    href="https://www.linkedin.com/in/tram-ngo-thi-bich-87613a242/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-2xl ms-2 text-gray-200 hover:text-pink-200 transition"
                  >
                    LinkedIn
                  </a>
                </p>


                <p>
                  <a
                    href="https://github.com/tramngo06"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-2xl ms-2 text-gray-200 hover:text-pink-200 transition"
                  >
                    Github
                  </a>
                </p>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}