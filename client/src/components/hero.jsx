 import { useContext } from "react";
import { Helper } from "../store/imp";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function Hero() {
  const { setsignup, Next, Prev, images, track } = useContext(Helper);

  return (
    <section
      id="q"
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center px-6"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Where <span className="text-cyan-500">Innovation</span> Meets{" "}
            <span className="text-purple-500">Code</span>.
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-xl">
            Whether you're a beginner or an expert, HackFest is the perfect place
            to learn, collaborate, and grow.
          </p>

          <div className="flex gap-5 mt-6">
            <button
              onClick={() => setsignup(true)}
              className="px-6 py-3 rounded-full bg-cyan-500 hover:bg-cyan-600 transition font-semibold text-black"
            >
              Register Now
            </button>

            <button className="px-6 py-3 rounded-full border border-gray-500 hover:border-cyan-400 transition">
              Learn More
            </button>
          </div>
        </div>


        <div className="flex flex-col items-center gap-4">

          
          <img
            src={`${images[track]}`}
            alt="Hackfest Hero"
            className="w-330 h-70 rounded-3xl shadow-2xl hover:scale-105 transition duration-300 rounded-4xl "
          />

          
          <div className="flex items-center gap-6  backdrop-blur-md px-5 py-3 rounded-full shadow-lg">

            <button
              onClick={Prev}
              className="p-3 rounded-full bg-gray-800 hover:bg-cyan-500 transition text-white hover:text-black"
            >
              <FaArrowLeft size={18} />
            </button>

            <span className="text-sm text-gray-400 tracking-wide">
              
            </span>

            <button
              onClick={Next}
              className="p-3 rounded-full bg-gray-800 hover:bg-purple-500 transition text-white hover:text-black"
            >
              <FaArrowRight size={18} />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;       