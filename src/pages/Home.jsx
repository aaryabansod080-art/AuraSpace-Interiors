import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import heroImage from "../assets/images/living.jpg";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <section
        className="min-h-screen pt-24 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-5">
          <div className="text-white max-w-3xl">

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold lrading-tight mb-6">
              Designing Spaces That Feel Like Home.
            </h1>

            <p className="text-base sm:text-lg md:text-xl mb-8 text-gray-200 leading-8 px-3">
              We create elegant and functional interiors that reflect your lifestyle.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <Link
                to="/portfolio"
                className="bg-[#1F2937] text-white px-8 py-3 rounded-lg hover:bg-[#C8A97E] hover:scale-105 transition-all duration-300"
              >
                Explore Designs
              </Link>

              <Link
                to="/contact"
                className="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
              >
                Book Consultation
              </Link>
            </div>

          </div>
        </div>

      </section>

      <section className="bg-[#F8F5F0] py-20 px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#1F2937]">
            Our Services
          </h2>

          <p className="mt-4 text-gray-600">
            Creating beautiful and functional spaces with elegant designs.
          </p>
        </div>


        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-[#1F2937] mb-3">
              Residential Interior
            </h3>

            <p className="text-gray-600">
              We design elegant homes, apartments and villas that match your lifestyle.
            </p>
          </div>


          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-[#1F2937] mb-4">
              Commercial Interior
            </h3>

            <p className="text-gray-600">
              Modern office, cafe and workspace designs that inspire productivity.
            </p>
          </div>


          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-[#1F2937] mb-4">
              Space Planning
            </h3>

            <p className="text-gray-600">
              Smart layouts and creative solutions to maximize your space.
            </p>
          </div>

        </div>

      </section>
      <Footer />
    </>
  );
}

export default Home;