function Step() {
  return (
    <section className="mt-20 px-6" id="k">
      <h1 className="text-center text-4xl font-bold text-purple-500 mb-14">
        Event Timeline
      </h1>

      <div className="relative max-w-6xl mx-auto">

        {/* LINE */}
        <div className="absolute top-7 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"></div>

        {/* TIMELINE ITEMS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">

          {/* STEP 1 */}
          <div className="flex flex-col items-center text-center z-10">
            <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-black font-bold text-xl shadow-lg">
              1
            </div>
            <h2 className="text-xl mt-4 text-cyan-400 font-semibold">
              Register
            </h2>
          </div>

          {/* STEP 2 */}
          <div className="flex flex-col items-center text-center z-10">
            <div className="w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center text-black font-bold text-xl shadow-lg">
              2
            </div>
            <h2 className="text-xl mt-4 text-purple-400 font-semibold">
              Sign-up on the web
            </h2>
          </div>

          {/* STEP 3 */}
          <div className="flex flex-col items-center text-center z-10">
            <div className="w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center text-black font-bold text-xl shadow-lg">
              3
            </div>
            <h2 className="text-xl mt-4 text-purple-400 font-semibold">
              Login
            </h2>
          </div>

          {/* STEP 4 */}
          <div className="flex flex-col items-center text-center z-10">
            <div className="w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center text-black font-bold text-xl shadow-lg">
              4
            </div>
            <h2 className="text-xl mt-4 text-purple-400 font-semibold">
              Event
            </h2>
          </div>

          {/* STEP 5 */}
          <div className="flex flex-col items-center text-center z-10">
            <div className="w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center text-black font-bold text-xl shadow-lg">
              5
            </div>
            <h2 className="text-xl mt-4 text-purple-400 font-semibold">
              Assessment
            </h2>
          </div>

          {/* STEP 6 */}
          <div className="flex flex-col items-center text-center z-10">
            <div className="w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center text-black font-bold text-xl shadow-lg">
              6
            </div>
            <h2 className="text-xl mt-4 text-purple-400 font-semibold">
              Certification
            </h2>
          </div>

        </div>

        {/* HOSTED AT */}
        <h1 className="text-center mt-10 text-4xl text-cyan-600">
          Hosted At
        </h1>
        <div className="text-center">
        <p className="text-3xl text-purple-600">ICSS LUCKNOW</p>
        <p className="text-2xl text-cyan-600">Ist Floor Sinha Market, Nirala Nagar</p>
        </div>
        

        <div className="mt-5 flex justify-center items-center">
          <img src="hosted2.PNG" alt="hosted image" />
        </div>

        {/* IMAGES */}
        <div className="flex flex-wrap justify-center items-center gap-12 mt-10">

          <div className="group bg-white/10 backdrop-blur-md p-4 rounded-2xl shadow-xl transition duration-300 hover:scale-105 hover:shadow-cyan-500/40">
            <img src="img1.webp" alt="img1" className="w-72 md:w-80 rounded-xl" />
          </div>

          <div className="group bg-white/10 backdrop-blur-md p-4 rounded-2xl shadow-xl transition duration-300 hover:scale-105 hover:shadow-purple-500/40">
            <img src="img2.webp" alt="img2" className="w-72 md:w-80 rounded-xl" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Step;
