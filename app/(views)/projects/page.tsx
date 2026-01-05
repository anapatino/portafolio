"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Project() {
  const projects = [
    {
      id: 1,
      title:
        "Cotiznow - Materials and Quotations Management for Hardware Stores",
      shortName: "Cotiznow",
      image: "/home/mobile-design-preview.png",
      description:
        "Mobile application for materials and quotations management in a hardware store, developed with Flutter and Firebase.",
      categories: ["Product Design", "Mobile App", "UX Research"],
      link: "/projects/",
    },
    {
      id: 3,
      title: "Maíz Restaurant - Web Platform Development ",
      shortName: "Maíz Restaurant",
      image: "/home/maiz-restaurant-preview.png",
      description:
        "Development of a web platform for Maíz restaurant with React and Next.js, deployed in Vercel. Firebase was used for user authentication and Cloud Firestore for data storage.",
      categories: [
        "Frontend Development",
        "User Authentication",
        "Web Platform Development",
        "online orders",
      ],
      link: "/projects/",
    },
    {
      id: 2,
      title:
        "Pegi - Information system for the management of degree processes in the system engineering program",
      shortName: "Pegi",
      image: "/home/web-design-preview.png",
      description:
        "Degree Management System - Universidad Popular del Cesar Development of a comprehensive platform for the automation and administration of degree processes in the Systems Engineering program. I implemented a robust architecture using Angular for a dynamic user interface and .NET Core on the backend, managing critical data in Postgres on AWS infrastructure.",
      categories: [
        "Web Design",
        "Information System",
        "Process Automation",
        "Academic Management",
      ],
      link: "/projects/",
    },
  ];

  return (
    <main className='min-h-screen pt-20 pb-20'>
      {/* Hero Section */}
      <section className='py-20 px-6 md:px-12'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            className='text-center mb-16'
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-4'>
              My <span style={{ color: "#C5B49D" }}>Portfolio</span>
            </h1>
            <p className='text-lg max-w-2xl mx-auto leading-relaxed'>
              A collection of projects showcasing my work in design and
              development. Each project represents a unique challenge and
              creative solution.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12'>
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className='group'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className='relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-4 border-transparent group-hover:border-[#c4b5a2]'>
                  {/* Image */}
                  <div className='relative h-[400px] md:h-[500px] overflow-hidden'>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className='object-cover group-hover:scale-105 transition-transform duration-500'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent' />

                    {/* Project Name */}
                    <div className='absolute bottom-8 left-8'>
                      <h3 className='text-white text-4xl md:text-5xl font-bold opacity-90 tracking-tight'>
                        {project.shortName}
                      </h3>
                    </div>

                    {/* Arrow Icon */}
                    <motion.div
                      className='absolute top-6 right-6 bg-[#c4b5a2] text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity'
                      whileHover={{ scale: 1.1 }}
                    >
                      <ArrowUpRight size={24} />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className='p-6 bg-white'>
                    <h3 className='text-2xl md:text-3xl font-bold mb-3'>
                      {project.title}
                    </h3>
                    <p className=' mb-4 leading-relaxed'>
                      {project.description}
                    </p>
                    <div className='flex flex-wrap gap-2'>
                      {project.categories.map((cat, idx) => (
                        <span
                          key={idx}
                          className='px-4 py-1 rounded-full bg-[#eeeadd] text-sm font-medium text-[#443A35]'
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
