"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Project() {
  const projects = [
    {
      id: 1,
      title: "Lirante - Food Delivery Solution",
      shortName: "Lirante",
      image: "/home/ui-ux-preview.png",
      description:
        "A comprehensive solution for delivery management, focusing on optimizing routes and user experience.",
      categories: ["Product Design", "Mobile App", "UX Research"],
      link: "/projects/",
    },
    {
      id: 2,
      title: "EcoGrow - E-commerce Platform",
      shortName: "EcoGrow",
      image: "/home/web-design-preview.png",
      description:
        "An eco-friendly marketplace designed with sustainability in mind, featuring a seamless checkout process.",
      categories: ["Web Design", "E-commerce", "Glassmorphism"],
      link: "/projects/",
    },
    {
      id: 3,
      title: "FitTrack - Mobile Fitness App",
      shortName: "FitTrack",
      image: "/home/landing-preview.png",
      description:
        "Advanced fitness tracking application with real-time data visualization and social features.",
      categories: ["Animation", "Mobile App", "Health Tech"],
      link: "/projects/",
    },
    {
      id: 4,
      title: "Zenith - Banking Dashboard",
      shortName: "Zenith",
      image: "/home/ui-ux-preview.png",
      description:
        "A secure and intuitive financial dashboard that simplifies complex transaction data.",
      categories: ["Dashboard", "UI Design", "Fintech"],
      link: "/projects/",
    },
  ];

  return (
    <main className="min-h-screen pt-20 pb-20">
      {/* Hero Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              My <span style={{ color: "#C5B49D" }}>Portfolio</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed">
              A collection of projects showcasing my work in design and
              development. Each project represents a unique challenge and
              creative solution.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-4 border-transparent group-hover:border-[#c4b5a2]">
                  {/* Image */}
                  <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Project Name */}
                    <div className="absolute bottom-8 left-8">
                      <h3 className="text-white text-4xl md:text-5xl font-bold opacity-90 tracking-tight">
                        {project.shortName}
                      </h3>
                    </div>

                    {/* Arrow Icon */}
                    <motion.div
                      className="absolute top-6 right-6 bg-[#c4b5a2] text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ArrowUpRight size={24} />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-white">
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.categories.map((cat, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-1 rounded-full bg-[#eeeadd] text-sm font-medium text-[#443A35]"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

