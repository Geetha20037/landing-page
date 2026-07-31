import StatCard from "./StatCard";

function Hero() {
  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "120+", label: "Projects Completed" },
    { number: "50+", label: "Team Members" },
    { number: "10+", label: "Years Experience" },
  ];

  return (
    <section
      id="home"
      className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white min-h-screen flex items-center py-24"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Build Your Future with TechNova
          </h1>

          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            We provide innovative web development solutions to help businesses
            grow with modern technology, responsive websites, and scalable
            applications.
          </p>

          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
            Get Started
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              number={stat.number}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;