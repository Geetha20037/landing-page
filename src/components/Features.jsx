function Features() {
  const features = [
    {
      title: "Responsive Design",
      description: "Our websites look perfect on mobile, tablet, laptop, and desktop devices.",
    },
    {
      title: "Fast Performance",
      description: "Optimized applications that load quickly and provide a smooth experience.",
    },
    {
      title: "Secure Solutions",
      description: "Built with modern security practices to keep your data safe and protected.",
    },
    {
      title: "Reusable Components",
      description: "Well-structured React components for easy maintenance and scalability.",
    },
    {
      title: "Modern Technologies",
      description: "Developed using React, Tailwind CSS, and the latest web development tools.",
    },
    {
      title: "24/7 Support",
      description: "Dedicated support team available to assist you whenever you need help.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-600">
            Our Features
          </h2>
          <p className="text-gray-600 mt-4">
            Discover the powerful features that make our services reliable,
            modern, and user-friendly.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-xl font-bold text-blue-600 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-700">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;