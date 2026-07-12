import aboutImage from "../assets/images/livingr.jpg";

function About() {
  return (   
    <div className="bg-[#F8F5F0] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side Image */}
        <div>
          <img
            src={aboutImage}
            alt="About AuraSpace Interiors"
            className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
          />
        </div>

        {/* Right Side Content */}
        <div>
          <h4 className="text-[#C8A97E] text-lg font-semibold uppercase mb-2">
            About Us
          </h4>

          <h1 className="text-5xl font-bold text-[#1F2937] mb-6">
            Designing Elegant Spaces with Passion
          </h1>

          <p className="text-gray-600 leading-8 mb-6">
            At AuraSpace Interiors, we believe every space should reflect
            your personality and lifestyle. We specialize in creating
            elegant, functional, and timeless interior designs for homes,
            offices, and commercial spaces.
          </p>

          <p className="text-gray-600 leading-8 mb-8">
            Our team combines creativity, quality craftsmanship, and
            attention to detail to transform ordinary spaces into
            extraordinary experiences.
          </p>

          <button className="bg-[#1F2937] text-white px-8 py-3 rounded-lg hover:bg-[#C8A97E] transition duration-300">
            Learn More
          </button>
        </div>

      </div>
    </div>
  );
}

export default About;