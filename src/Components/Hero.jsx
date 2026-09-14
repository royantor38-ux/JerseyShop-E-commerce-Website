const Hero = () => {
  return (
    <section className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-8 py-28">

        <p className="text-red-500 uppercase tracking-widest font-semibold">
          Official Football Jerseys
        </p>

        <h1 className="text-6xl font-extrabold mt-5 leading-tight">
          Wear Your <span className="text-red-500">Passion</span>
        </h1>

        <p className="text-gray-300 mt-6 max-w-xl text-lg">
          Explore premium football jerseys from clubs and national teams around
          the world. Authentic designs with worldwide delivery.
        </p>

        <div className="mt-10 flex gap-5">
          <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition">
            Shop Now
          </button>

          <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold transition">
            Explore
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;