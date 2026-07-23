import Image from "next/image";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});

export default function Contact() {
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
          
          {/* Left */}
          <div className="relative h-[700px] border-r border-pink-300">
            <Image
              src="/profile.PNG"
              alt="Contact"
              fill
              className="object-cover"
            />
          </div>

          {/* Right */}
          <div className="flex flex-col">

            {/* Top */}
            <div className="flex-1 border-b border-pink-300 flex items-center justify-center">
              <div>
                <h3
                  className={`${playfair.className} text-5xl text-pink-300`}
                >
                  Let's Work Together
                </h3>
              </div>
            </div>

            {/* Bottom */}
            <div className="h-64 flex items-center justify-center">
              <div className="space-y-4">

                <p className="text-pink-300">
                  Email:
                  <span className="italic ms-10">
                    tramthibichngo@gmail.com
                  </span>
                </p>

                <p className="text-pink-300">
                  Phone:
                  <span className="italic ms-10">
                    (309) 973-9082
                  </span>
                </p>

                <p className="text-pink-300">
                  LinkedIn:
                  <span className="italic ms-8">
                    https://www.linkedin.com/in/tram-ngo-thi-bich-87613a242/
                  </span>
                </p>

                <p className="text-pink-300">
                  GitHub:
                  <span className="italic ms-10">
                    https://github.com/tramngo06
                  </span>
                </p>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}