import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});


export default function Aout(){
    return(
        <section 
        id= "about"
        className="min-h-screen bg-gradient-tob from-[#1d1028] to -black text-white px-20 py-32"
        >
        <div className="max-w-7xl mx-auto">
        {/*Section Title*/}
        <div className="text-center mb-20">
            <h2 className="text-5xl tracking-[0.2em] font-bold mt-4">
                About Me
                </h2>
            <p className="text-gray text-3xl mx-auto mt-6 text-2xl">
                A builder who
                <span className={`${playfair.className} ms-4 text-4xl text-pink-300`}>
                        listen and collab first
                    </span>
            </p>


            {/*Cards to desceribge who am i*/}


            <div className=" rounded-3xl border border-pink-300/20 bg-white/5 backdrop-blur-lg p-8 hover:border-pink-300 transition duration-300 hover:-translate-y-2">
                <h3 className={`${playfair.className} text-1xl font-bold text-pink-300`}>
                    Who Am I?

                </h3>
                <p className="text-gray-300 mt-3">
                    An analyst, teamate, and lifelong learner. I obsess over how AI can turn complex data into simple, personalized experiences that people enjoy using.


                </p>
            </div>
           
            <div className="rounded-3xl border border-pink-300/20 bg-white/5 backdrop-blur-lg p-8 hover:border-pink-300 transition duration-300 hover:-translate-y-2">
                <h3 className={`${playfair.className} text-1xl font-bold text-pink-300`}>
                    What do I do?
                </h3>
                <p className="text-gray-300 mt-3">
                    I build intelligent, data-driven solutions that transform complex information into meaningful experiences.


                </p>
            </div>

        
            <div className="rounded-3xl border border-pink-300/20 bg-white/5 backdrop-blur-lg p-8 hover:border-pink-300 transition duration-300 hover:-translate-y-2">
                <h3 className={`${playfair.className} text-1xl font-bold text-pink-300`}>
                    How Do I Do?
                </h3>
                <p className="text-gray-300 mt-3">
                    start by understanding the problem, explore the data, and build solutions through thoughtful design, experimentation, and continuous iteration.

                </p>
            </div>

            <div className="rounded-3xl border border-pink-300/20 bg-white/5 backdrop-blur-lg p-8 hover:border-pink-300 transition duration-300 hover:-translate-y-2">
                <h3 className={`${playfair.className} text-1xl font-bold text-pink-300`}>
                    Why Do I Do?

                </h3>
                <p className="text-gray-300 mt-3">
                    I believe technology should make life simpler, not more complicated. I build AI and data-driven solutions that help people, empower businesses, and create meaningful real-world impact.
                </p>
            </div>
        </div>
            </div>
        </section>
    );
}