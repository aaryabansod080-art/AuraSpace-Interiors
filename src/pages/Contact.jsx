function Contact() {
  return (
    <div className="bg-[#F3EFE8] min-h-screen pt-24 pb-20 px-6">  
        <div className="max-w-6xl mx-auto">

      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-[#C8A97E] uppercase tracking-[5px] font-semibold">
          Contact Us
        </p>

        <h1 className="text-5xl font-bold text-[#1F2937] mt-3">
          Let's Design Your Dream Space
        </h1>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          We'd love to hear about your project. Get in touch with us today.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Left Side */}
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-3xl font-bold text-[#1F2937] mb-8">
            Get In Touch
          </h2>

          <div className="space-y-6 text-gray-700">

            <div>
              <h3 className="font-semibold text-[#1F2937]">📍 Address</h3>
              <p>Nagpur, Maharashtra, India</p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1F2937]">📞 Phone</h3>
              <p>+91 93733 60649 </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1F2937]">📧 Email</h3>
              <p>info@auraspace.com</p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1F2937]">🕒 Working Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 7:00 PM</p>
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#C8A97E]"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#C8A97E]"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#C8A97E]"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#C8A97E]"
            ></textarea>

            <button
              className="w-full bg-[#1F2937] text-white py-3 rounded-lg hover:bg-[#C8A97E] hover:text-[#1F2937] transition-all duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
    </div>
  );
}

export default Contact;