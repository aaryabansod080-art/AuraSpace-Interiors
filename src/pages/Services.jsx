function Service() {
  return (
    <section className="min-h-screen bg-[#F8F5F0] py-20 px-6">

      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-[#1F2937]">
          Our Services
        </h1>

        <p className="mt-4 text-gray-600">
          We create elegant interiors that make every space beautiful.
        </p>
      </div>


      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
          <img
            src="/src/assets/images/residental.jpg"
            alt="Residential"
            className="w-full h-56 object-cover"
          />

          <div className="p-6">
            <h2 className="text-2xl font-bold text-[#1F2937] mb-3">
              Residential Interior
            </h2>

            <p className="text-gray-600">
              Beautiful home designs created according to your lifestyle.
            </p>
          </div>
        </div>


        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
          <img
            src="/src/assets/images/com.jpg"
            alt="Commercial"
            className="w-full h-56 object-cover"
          />

          <div className="p-6">
            <h2 className="text-2xl font-bold text-[#1F2937] mb-3">
              Commercial Interior
            </h2>

            <p className="text-gray-600">
              Modern office and workspace designs with premium looks.
            </p>
          </div>
        </div>


        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
          <img
            src="/src/assets/images/space.jpg"
            alt="Planning"
            className="w-full h-56 object-cover"
          />

          <div className="p-6">
            <h2 className="text-2xl font-bold text-[#1F2937] mb-3">
              Space Planning
            </h2>

            <p className="text-gray-600">
              Smart layouts and creative solutions for your space.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Service;