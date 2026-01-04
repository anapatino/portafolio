"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  const experiences = [
    {
      company: "Grownet UK",
      location: "Londres, Inglaterra",
      period: "Abril 2024 - Presente",
      role: "Frontend Developer",
      description:
        "Frontend developer with experience in Next.js as framework, based on React. Occasionally, I have worked on the implementation of modules in React Native. In addition, I provide support in version control with Git and in the implementation of projects in Vercel",
      dotColor: "#C5B49D",
    },
    {
      company: "Freelance",
      location: "Colombia",
      period: "January 2020 – Abril 2024",
      role: "Developer React & UI/UX Designer",
      description:
        "As a freelance developer, I have designed and developed various web and mobile applications, adapting to each project's needs.",
      dotColor: "#1A1A1A",
    },
    {
      company: "Maiz",
      location: "United States",
      period: "July 2024 - August 2024",
      role: "Web Platform Development",
      description:
        "Development of a web platform for Maíz restaurant with React and Next.js, deployed in Vercel. Firebase was used for user authentication and Cloud Firestore for data storage",
      dotColor: "#C5B49D",
    },
  ];

  return (
    <main className="min-h-screen pt-20 pb-20">
      {/* Hero Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="w-full md:w-1/2 flex justify-center"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative w-full aspect-square max-w-[450px] overflow-hidden rounded-[80px]">
                <Image
                  src="/home/background-about-me.jpeg"
                  alt="Ana Profile"
                  layout="fill"
                  objectFit="cover"
                  className="hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.div
              className="w-full md:w-1/2 space-y-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
                  About <span style={{ color: "#C5B49D" }}>Me</span>
                </h1>
                <p className="text-lg leading-relaxed max-w-lg">
                  My experience working in international environments allows me
                  to quickly adapt to global standards and successfully manage
                  multiple tasks simultaneously. I have demonstrated a strong
                  commitment to delivering results, leading projects from
                  conception to final deployment in diverse sectors.
                </p>
                <p className="text-lg leading-relaxed max-w-lg">
                  Proactive and dynamic problem solver, efficiently handling
                  multiple tasks successfully.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-8">
                <motion.div
                  className="space-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <h3 className="text-4xl font-bold">3+ Years</h3>
                  <p
                    className="text-[#C5B49D] font-medium"
                    style={{ fontFamily: "poppins" }}
                  >
                    Experience
                  </p>
                </motion.div>
                <motion.div
                  className="space-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <h3 className="text-4xl font-bold">Global Reach</h3>
                  <p
                    className="text-[#C5B49D] font-medium"
                    style={{ fontFamily: "poppins" }}
                  >
                    UK-based projects
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            My Work <span style={{ color: "#C5B49D" }}>Experience</span>
          </motion.h2>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-gray-400 -translate-x-1/2 hidden md:block" />

            <div className="space-y-12 md:space-y-24">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-32 items-start"
                >
                  <div className="md:text-right">
                    <h3 className="text-2xl md:text-3xl font-bold text-black">
                      {exp.company}
                    </h3>
                    <p className="font-medium text-lg mt-1" style={{ color: "#C5B49D" }}>
                      {exp.location}
                    </p>
                    <span
                      className="text-black font-medium mt-2 block"
                      style={{ fontFamily: "Poppins, sans-serif" }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <div className="absolute left-1/2 -translate-x-1/2 top-2 hidden md:flex items-center justify-center z-10">
                    <div className="w-10 h-10 rounded-full border-2 border-dashed border-black flex items-center justify-center bg-[#F5F0E8]">
                      <div
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: exp.dotColor }}
                      />
                    </div>
                  </div>

                  <div className="md:text-left">
                    <h3 className="text-2xl md:text-3xl font-bold text-black">
                      {exp.role}
                    </h3>
                    <p className="text-black mt-4 leading-relaxed max-w-md">
                      {exp.description}
                    </p>
                  </div>

                  <div className="w-full h-px bg-[#C5B49D] md:hidden" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

  
    </main>
  );
}

