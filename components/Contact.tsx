import { Playfair_Display } from "next/font/google";
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
});

export default function Contact(){
    return (
        <section
        id="contact"
        className="min-h-screen bg-gradient-to-b from-[#12081f] to-black text-white px-20 py-32"
        >
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-5xl font-bold tracking-[0.2em]">
                    Contact 
                </h2>
                <p className="mt-4">
                    Thank you for visiting my portfolio, I would love to connect with you. Feel free to send me an email, I read every one. 
                    <span className={`${playfair.className} ms-4 text-4xl text-pink-300`}>
                        Let's Talk!
                    </span>
                </p>

                {/*Contact Info*/}
                <div className="mt-16">
                    <div>
                        <p className ="text-pink-300"></p>
                        <a
                        href="tramthibichngo@gmail.com"
                        className="text-xl hover:text-pink-300 transition"
                        >
                            tramthibichngo@gmail.com
                        </a>
                    </div>
                    <div>
                        <p className ="text-pink-300"></p>
                        <a
                        href="https://www.linkedin.com/in/tram-ngo-thi-bich-87613a242/"
                        target="_blank"
                        rel="nonopener nonreferer"
                        className="mt-5 text-xl text-white hover:text-pink-300 hover:underline transition duration-300"
                        >
                            Linkedin
                        </a>
                        <p className ="text-pink-300"></p>
                        <a
                        href="https://github.com/tramngo06"
                        target="_blank"
                        rel="nonopener nonreferer"
                        className="mt-5 text-xl text-white hover:text-pink-300 hover:underline transition duration-300"
                        >
                            Github
                        </a>
                        
                    </div>
                    
                    {/* Resume Button */}
                    <div className="mt-16">
                        <button 
              onClick={() => window.open("DS Resume - Google Docs.pdf", "_blank")}
              className="px-6 py-3 rounded-full border border-pink-300 text-pink-400 hover:bg-pink-50">
                Download Resume
              </button>
                    </div>

                </div>
            </div>
        </section>
    )
}