function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "We build fast, responsive, and modern websites using the latest technologies.",
    },
    {
      title: "UI/UX Design",
      description:
        "Designing clean, user-friendly, and attractive interfaces for better user experience.",
    },
    {
      title: "API Integration",
      description:
        "Seamlessly connect your applications with secure and efficient APIs.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-600">
            Our Services
          </h2>
          <p className="text-gray-600 mt-4">
            We provide high-quality digital solutions to help your business grow.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-700 mb-6">
                {service.description}
              </p>

              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;