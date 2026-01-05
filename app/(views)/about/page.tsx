"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Award, GraduationCap } from "lucide-react";

export default function About() {
  const universityTravels = [
    {
      university: "SENA Medellín",
      location: "Antioquia, Colombia",
      image: "/about/sena-medellin.jpeg",
      description:
        "I began my career with a global mindset at SENA Medellín, Antioquia. This experience marked my first step into the entrepreneurial ecosystem, allowing me to explore the world of business and innovation up close.",
    },
    {
      university: "Polytechnic University Jaime Isaza Cadavid",
      location: "Antioquia, Colombia",
      image: "/about/polytechnic-university-jaime.jpeg",
      description:
        "Exploring the cutting edge of IT talent at the Jaime Isaza Cadavid Polytechnic in Medellín. During this experience, I delved into the potential of Artificial Intelligence and Virtual Reality, interacting with immersive environments and AI games.",
    },
    {
      university: "University of Antioquia",
      location: "Antioquia, Colombia",
      image: "/about/university-antioquia.jpeg",
      description:
        "I participated in an academic tour of the University of Antioquia, exploring the Faculty of Engineering and delving into the dynamics of Game Development.",
    },
  ];

  return (
    <main className='min-h-screen pt-20 pb-20 overflow-hidden'>
      {/* Hero Section (Tu sección original) */}
      <section className='py-20 px-6 md:px-12'>
        <div className='max-w-6xl mx-auto'>
          <motion.div
            className='flex flex-col md:flex-row items-center justify-between gap-12'
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div className='w-full md:w-1/2 flex justify-center'>
              <div className='relative w-full aspect-square max-w-[450px] overflow-hidden rounded-[80px]'>
                <Image
                  src='/home/background-about-me.jpeg'
                  alt='Ana Profile'
                  fill
                  className='object-cover hover:scale-105 transition-transform duration-500'
                />
              </div>
            </motion.div>

            <motion.div className='w-full md:w-1/2 space-y-8'>
              <div className='space-y-4'>
                <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold'>
                  About <span style={{ color: "#C5B49D" }}>Me</span>
                </h1>
                <p className='text-lg leading-relaxed max-w-lg'>
                  Currently balancing my final years of University with
                  real-world software development. This hybrid path allows me to
                  apply academic theories directly into high-performance
                  international projects.
                </p>
              </div>

              <div className='grid grid-cols-2 gap-8'>
                <div className='space-y-1'>
                  <h3 className='text-4xl font-bold'>Senior</h3>
                  <p className='text-[#C5B49D] font-medium'>CS Student</p>
                </div>
                <div className='space-y-1'>
                  <h3 className='text-4xl font-bold'>Global</h3>
                  <p className='text-[#C5B49D] font-medium'>Tech Traveler</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- NUEVA SECCIÓN: UNIVERSITY TRAVELS --- */}
      <section className='py-20  px-6 md:px-12'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex items-center gap-4 mb-12'>
            <GraduationCap size={40} className='text-[#C5B49D]' />
            <h2 className='text-4xl md:text-5xl font-bold'>
              University <span className='text-[#C5B49D]'>Journeys</span>
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {universityTravels.map((travel, index) => (
              <motion.div
                key={index}
                className='group bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className='relative h-64 overflow-hidden'>
                  <Image
                    src={travel.image}
                    alt={travel.university}
                    fill
                    className='object-cover group-hover:scale-110 transition-transform duration-500'
                  />
                </div>
                <div className='p-6'>
                  <div className='flex items-center gap-2 text-[#C5B49D] mb-2'>
                    <MapPin size={16} />
                    <span className='text-sm font-bold uppercase tracking-widest'>
                      {travel.location}
                    </span>
                  </div>
                  <h4 className='text-xl font-bold mb-2'>
                    {travel.university}
                  </h4>
                  <p className='text-gray-600 text-sm'>{travel.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// Icono auxiliar no importado arriba
function Star({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' />
    </svg>
  );
}
