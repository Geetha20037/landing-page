function About() {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-600">
            About TechNova
          </h2>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            TechNova is a modern software company focused on building innovative,
            secure, and scalable web applications. We help businesses transform
            their ideas into successful digital solutions through cutting-edge
            technology and expert development.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-700">
              Our mission is to empower businesses with reliable, responsive,
              and high-quality web solutions that improve productivity and
              deliver exceptional user experiences.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-xl transition duration-300">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-700">
              Our vision is to become a trusted global technology partner by
              delivering innovative digital products that drive growth and
              inspire transformation.
            </p>
          </div>
        </div>

        {/* Read More Button */}
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}

export default About;