"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Calendar, Award, GraduationCap } from "lucide-react";

export default function About() {
  const universityTravels = [
    {
      university: "MIT Media Lab",
      location: "Cambridge, USA",
      image: "/about/mit-visit.jpg",
      description: "Research visit focusing on human-computer interaction.",
    },
    {
      university: "Oxford University",
      location: "Oxford, UK",
      image: "/about/oxford.jpg",
      description:
        "International seminar on sustainable software architecture.",
    },
    {
      university: "Universidad de los Andes",
      location: "Bogotá, Colombia",
      image: "/about/uniandes.jpg",
      description:
        "Guest student at the Innovation and Entrepreneurship summit.",
    },
  ];

  const events = [
    {
      title: "Google DevFest 2024",
      role: "Participant & Learner",
      date: "Nov 2024",
      description: "Deep dive into Cloud Computing and Gemini AI models.",
      icon: <Star size={20} />,
    },
    {
      title: "Hackathon: Future Cities",
      role: "Lead Developer (2nd Place)",
      date: "Sept 2024",
      description:
        "Built an IoT solution for urban waste management in 48 hours.",
      icon: <Award size={20} />,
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

      {/* --- NUEVA SECCIÓN: EVENTS & HACKATHONS --- */}
      <section className='py-20 px-6 md:px-12'>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold mb-4'>
              Tech Community <span className='text-[#C5B49D]'>& Events</span>
            </h2>
            <p className='text-gray-500'>
              Where I grow, share, and build with others.
            </p>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
            {events.map((event, index) => (
              <motion.div
                key={index}
                className='flex gap-6 p-8 rounded-[40px] bg-[#1A1A1A] text-white'
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className='bg-[#C5B49D] p-4 h-fit rounded-2xl text-white'>
                  {event.icon}
                </div>
                <div className='space-y-3'>
                  <div className='flex justify-between items-center'>
                    <span className='text-[#C5B49D] font-bold text-sm tracking-tighter'>
                      {event.date}
                    </span>
                    <span className='bg-white/10 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest'>
                      Event
                    </span>
                  </div>
                  <h3 className='text-2xl font-bold'>{event.title}</h3>
                  <p className='text-[#C5B49D] font-medium text-sm'>
                    {event.role}
                  </p>
                  <p className='text-gray-400 text-sm leading-relaxed'>
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className='py-10 text-center'>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className='bg-[#C5B49D] text-white px-10 py-4 rounded-full font-bold shadow-lg'
        >
          Let&apos;s collaborate
        </motion.button>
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
