export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-green-500 to-teal-600 text-white text-center px-6">
      <h1 className="text-5xl font-bold mb-6">Explore the World</h1>
      <p className="text-lg max-w-2xl">
        Find amazing travel destinations, guides, and tips to make your journey unforgettable.
      </p>
      <button className="mt-6 bg-white text-green-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition">
        Plan Your Trip
      </button>
    </div>
  );
}
