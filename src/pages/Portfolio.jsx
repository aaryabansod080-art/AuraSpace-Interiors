import livingRoom from "../assets/images/living.jpg";
import bedroom from "../assets/images/bed.jpg";
import kitchen from "../assets/images/kitchen.jpg";
import office from "../assets/images/office.jpg";
import dining from "../assets/images/dining.jpg.jpg";
import Villa from "../assets/images/villa.jpg";

const projects = [
  {
    image: livingRoom,
    title: "Luxury Living Room",
    category: "Residential",
  },
  {
    image: bedroom,
    title: "Modern Bedroom",
    category: "Residential",
  },
  {
    image: kitchen,
    title: "Contemporary Kitchen",
    category: "Kitchen Design",
  },
  {
    image: office,
    title: "Corporate Office",
    category: "Commercial",
  },
  {
    image: dining,
    title: "Elegant Dining Area",
    category: "Interior Styling",
  },
  {
    image: Villa,
    title: "Luxury Villa",
    category: "Premium Project",
  },
];

function Portfolio() {
  return (
    <div className="bg-[#F8F5F0] min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-[#C8A97E] uppercase tracking-[6px] font-semibold">
            Our Work
          </p>

          <h1 className="text-5xl font-bold text-[#1F2937] mt-3">
            Featured Interior Projects
          </h1>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-7">
            Explore our collection of thoughtfully designed residential and commercial spaces that combine luxury, comfort and functionality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700" />
  
              <div className="p-7">
                <p className="text-[#C8A97E] uppercase tracking-[3px] text-sm font-semibold">
                  {project.category}
                </p>

                <h2 className="text-2xl font-bold text-[#1F2937] mt-3">
                  {project.title}
                </h2>

                <p className="text-gray-600 mt-4 leading-7">
                  Premium interiors designed with elegance, comfort and timeless style.
                </p>

                <button className="mt-6 bg-[#1F2937] text-white px-6 py-3 rounded-lg hover:bg-[#C8A97E] hover:text-[#1F2937]  hover:scale-105 transition-all duration-300">
                  Explore Design
                </button>
              </div>
            </div>
          ))}
      </div>

    </div>
    </div >
  );
}

export default Portfolio;