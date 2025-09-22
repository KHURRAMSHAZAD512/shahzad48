export default function HomePage() {
  return (
    <section className="text-center py-24">
      <h2 className="text-6xl font-extrabold mb-6 text-indigo-700 shine-text">
        Welcome to My Shining Portfolio
      </h2>
      <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
        Building <span className="font-bold text-purple-600">shiny</span>, 
        <span className="font-bold text-blue-600">modern</span>, and 
        <span className="font-bold text-pink-600">premium</span> websites. 🌟
      </p>
      <button className="btn-glow">✨ Explore Now</button>

      <div className="relative mt-16 group max-w-4xl mx-auto perspective">
        <img
          src="khurram.jpg"
          alt="Shining Banner"
          className="mx-auto rounded-3xl shadow-2xl border-4 border-white transform group-hover:scale-105 transition-transform duration-500 group-hover:shadow-[0_0_60px_rgba(124,58,237,0.8)]"width={100}height={100}
        />
      </div>
    </section>
  );
}
