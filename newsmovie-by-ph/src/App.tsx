function App() {
  const movies = [
    { id: 1, title: "The Dark Knight", score: 4.9, img: "https://via.placeholder.com/300x450?text=Batman" },
    { id: 2, title: "Inception", score: 4.8, img: "https://via.placeholder.com/300x450?text=Inception" },
    { id: 3, title: "Interstellar", score: 4.7, img: "https://via.placeholder.com/300x450?text=Interstellar" },
    { id: 4, title: "Oppenheimer", score: 4.8, img: "https://via.placeholder.com/300x450?text=Oppenheimer" },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-light-text font-sans">
      {/* Navbar */}
      <nav className="p-5 bg-black/50 border-b border-gray-800 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md">
        <h1 className="text-3xl font-bold text-primary tracking-widest cursor-pointer">🎬 ReviewHub</h1>
        <button className="bg-primary px-6 py-2 rounded-full font-bold hover:bg-red-700 transition transform hover:scale-105">Login</button>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto p-8">
        <h2 className="text-4xl font-bold mb-8 border-l-4 border-primary pl-4">🔥 หนังยอดนิยม</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-dark-card rounded-xl overflow-hidden shadow-lg hover:shadow-primary/50 transition duration-300 transform hover:-translate-y-2 cursor-pointer group">
              <div className="relative overflow-hidden">
                <img src={movie.img} alt={movie.title} className="w-full h-[400px] object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-yellow-400 font-bold">★ {movie.score}</div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold group-hover:text-primary transition">{movie.title}</h3>
                <p className="text-gray-400 text-sm mt-2">Action / Sci-Fi</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;