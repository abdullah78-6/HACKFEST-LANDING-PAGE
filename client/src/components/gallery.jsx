function Gal() {
  return (
    <section className="mt-24 px-6 relative overflow-hidden" id="l">
      
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 blur-3xl"></div>

      <h1 className="relative text-cyan-400 text-3xl md:text-5xl font-extrabold text-center mb-4 tracking-wide ">
        Gallery 
      </h1>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

        {[
          ["new1.jfif"],
          ["new2.jfif"],
          ["new3.jfif"],
          ["new4.jfif"],
          ["new5.jfif"],
          // ["g6.webp", "Uttranchal University"],
          // ["g7.webp", "Uttranchal University"],
          // ["g8.webp", "Uttranchal University"],
          // ["g9.webp", "Lovely Professional University"],
          // ["g10.webp", "Lovely Professional University"],
          // ["g11.webp", "Lovely Professional University"],
          // ["g12.webp", "Lovely Professional University"],
          // ["g13.webp", "SIRT"],
          // ["g14.webp", "SIRT"],
          // ["g15.webp", "SIRT"],
          // ["g16.webp", "SIRT"],
        ].map(([img, title], index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-cyan-500/40 transition-all duration-500"
          >
            <img
              src={img}
              alt={title}
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end">
              <div className="p-5 w-full">
                <h1 className="text-white text-lg font-semibold tracking-wide">
                  {title}
                </h1>
                <div className="w-10 h-1 bg-cyan-400 mt-2 rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gal;
