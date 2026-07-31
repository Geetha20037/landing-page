function StatCard({ number, label }) {
  return (
    <div className="bg-white text-gray-800 rounded-xl shadow-lg p-6 text-center hover:scale-105 transition duration-300">
      <h2 className="text-3xl font-bold text-blue-600">{number}</h2>
      <p className="mt-2">{label}</p>
    </div>
  );
}

export default StatCard;