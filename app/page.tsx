"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import WaveDivider from "./components/common/WaverDivider";
import { ArrowUpRight, ChevronRight, ChevronLeft } from "lucide-react";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);
  const scrollRef = useRef<HTMLDivElement>(null);
  const experiences = [
    {
      company: "Grownet UK",
      location: "Londres, Inglaterra",
      period: "Abril 2024 - Presente",
      role: "Experience Designer",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales.",
      dotColor: "#C5B49D", // Color crema/café claro
    },
    {
      company: "Freelance",
      location: "Colombia",
      period: "January 2020 – Abril 2024",
      role: "UI/UX Designer",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales.",
      dotColor: "#1A1A1A", // Negro
    },
    {
      company: "Maiz",
      location: "United States",
      period: "July 2024 - August 2024",
      role: "Lead UX Designer",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales.",
      dotColor: "#C5B49D",
    },
  ];

  const services = [
    {
      title: "UI/ UX Design",
      image: "/home/ui-ux-preview.png",
      color: "bg-[#1A1A1A]",
    },
    {
      title: "Web Design",
      image: "/home/web-design-preview.png",
      color: "bg-[#EAE3D9]",
    },
    {
      title: "Landing Page",
      image: "/home/landing-preview.png",
      color: "bg-[#EAE3D9]",
    },
    {
      title: "Mobile Apps",
      image: "/home/ui-ux-preview.png",
      color: "bg-[#1A1A1A]",
    }, // Extra para probar carrusel
  ];

  // Manejo de responsive para el carrusel
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsToShow(1);
      else if (window.innerWidth < 1024) setItemsToShow(2);
      else setItemsToShow(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalDots = services.length - itemsToShow + 1;

  /* =======================
     Sync dots on mobile scroll
  ======================= */
  const handleScroll = () => {
    if (window.innerWidth < 1024 && scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const width = scrollRef.current.offsetWidth;
      const index = Math.round(scrollLeft / width);
      setCurrentIndex(index);
    }
  };

  /* =======================
     Scroll when clicking dots (mobile)
  ======================= */
  const handleDotClick = (index: number) => {
    setCurrentIndex(index);

    if (window.innerWidth < 1024 && scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: index * width,
        behavior: "smooth",
      });
    }
  };

  const categories = [
    "Landing Page",
    "Product Design",
    "Animation",
    "Glassmorphism",
    "Cards",
  ];

  const projects = [
    {
      id: 1,
      title: "Lirante - Food Delivery Solution",
      image: "/home/ui-ux-preview.png",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    // Añade más proyectos aquí para el carrusel
  ];

  return (
    <main className='w-full '>
      {/* --- Presentacion sección --- */}
      <section className=' min-h-screen pt-10 sm:pt-12 pb-20 text-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* --- Títulos Principales --- */}
          <div className='text-center mb-16'>
            <div className='relative flex justify-center items-center mb-6'>
              <div className='relative'>
                <span
                  className='block px-4 py-1 rounded-full border-1 border-black  text-black text-md font-bold shadow-sm'
                  style={{ fontFamily: "Urbanist, poppins" }}
                >
                  Hello!
                </span>
                {/* Líneas decorativas tipo "saludo" */}
                <svg
                  width='70'
                  height='60'
                  viewBox='0 0 70 60'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                  className='absolute -top-6 -right-10'
                >
                  <path
                    d='M60 10C62 20 66 30 68 36'
                    stroke='#E4DCC0'
                    strokeWidth='6'
                    strokeLinecap='round'
                  />
                  <path
                    d='M44 4C48 14 54 26 56 32'
                    stroke='#E4DCC0'
                    strokeWidth='6'
                    strokeLinecap='round'
                  />
                  <path
                    d='M30 10C34 18 38 26 40 32'
                    stroke='#E4DCC0'
                    strokeWidth='6'
                    strokeLinecap='round'
                  />
                </svg>
              </div>
            </div>
            <h1 className='text-6xl sm:text-7xl lg:text-8xl font-serif font-extrabold  mt-2'>
              I&apos;m{" "}
              <span style={{ color: "var(--color-classic-taupe)" }}>Ana</span>,
            </h1>
            <h2 className='text-4xl sm:text-5xl lg:text-6xl font-bold '>
              Frontend Developer
            </h2>
          </div>

          {/* --- Contenido Principal (Responsive Grid/Flex) --- */}
          <div className='flex flex-col lg:flex-row items-center justify-center  lg:items-start lg:space-x-12 max-w-5xl mx-auto'>
            {/* 1. Cita y Descripción */}
            <div className='w-[80%] sm:w-[60%]  lg:w-[30%] mb-10 lg:mb-0 mt-10  order-2 lg:order-1 text-center lg:text-left '>
              <blockquote className='flex flex-row lg:flex-col items-center lg:items-start'>
                <span className='mb-0 text-7xl font-serif hidden sm:block'>
                  “
                </span>
                <p className='ml-2  md:-mt-8 lg:ml-0 lg:mt-0   text-lg'>
                  Proactive and dynamic problem solver, efficiently handling
                  multiple tasks successfully.
                </p>
              </blockquote>
            </div>

            {/* 2. Imagen Circular y Botones */}
            <div className='relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full  shadow-2xl order-1 lg:order-2 mb-14 sm:mb-10'>
              {/* Utiliza el componente next/image para optimización */}
              <Image
                src={"/home/background-anape.jpeg"}
                alt='Ana, Frontend Developer'
                layout='fill'
                objectFit='cover'
                className='rounded-full'
              />

              {/* Contenedor de Botones - Centrado en la parte inferior */}
              <div className='absolute inset-x-0 -bottom-4 flex justify-center z-10 pointer-events-auto'>
                {/* Contenedor Principal con Efecto Glass */}
                <div
                  className='flex items-center rounded-full p-1.5 transition-all duration-300 backdrop-blur-md border border-white/20'
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.05)", // Fondo casi transparente
                    boxShadow: `
            0 0 0 1px rgba(255, 255, 255, 0.1), 
            0 8px 32px 0 rgba(0, 0, 0, 0.36)
          `,
                  }}
                >
                  {/* Botón Portfolio (El botón con color) */}
                  <a
                    href='#'
                    className='min-w-[150px] group flex items-center justify-center h-10 px-8 rounded-full font-medium text-lg transition-all duration-300 hover:brightness-110 active:scale-95'
                    style={{
                      backgroundColor: "var(--color-classic-taupe)",
                      color: "white",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    }}
                  >
                    Portfolio
                    <svg
                      className='ml-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'
                      width='22'
                      height='22'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    >
                      <line x1='7' y1='17' x2='17' y2='7' />
                      <polyline points='8 7 17 7 17 16' />
                    </svg>
                  </a>

                  {/* Botón Hire me (Transparente) */}
                  <a
                    href='#'
                    className='min-w-[150px] flex items-center justify-center h-10 px-10 rounded-full font-medium text-lg text-white transition-all duration-300 hover:bg-white/10 active:scale-95'
                  >
                    Hire me
                  </a>
                </div>
              </div>
            </div>

            {/* 3. Experiencia y Estrellas */}
            <div className='lg:w-[25%] text-center lg:text-right order-3 lg:order-3 mt-2 lg:mt-10'>
              {/* Estrellas */}
              <div className='flex justify-center lg:justify-end mb-2  text-2xl space-x-1'>
                {/* Usa iconos de estrellas reales o un componente de estrella si usas una librería de iconos */}
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              {/* Texto de Experiencia */}
              <h3 className='text-5xl font-extrabold text-black'>4 Years</h3>
              <p className='text-lg '>Experience</p>
            </div>
          </div>
        </div>
      </section>
      {/* --- Experiencia sección --- */}
      <section className=' py-20 px-6 md:px-10 overflow-hidden'>
        <div className='max-w-6xl mx-auto'>
          {/* Título de la sección */}
          <h2 className='text-4xl md:text-6xl font-bold text-center mb-16 flex justify-center items-center gap-4'>
            <span className='text-black'>My Work</span>
            <span
              className='  font-medium'
              style={{ color: "var(--color-classic-taupe)" }}
            >
              Experience
            </span>
          </h2>

          <div className='relative'>
            {/* Línea punteada central (Solo visible en Desktop) */}
            <div className='absolute left-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-gray-400 -translate-x-1/2 hidden md:block' />

            <div className='space-y-12 md:space-y-24'>
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className='relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-32 items-start'
                >
                  {/* Lado Izquierdo: Empresa y Fecha */}
                  <div className='md:text-right'>
                    <h3 className='text-2xl md:text-3xl font-bold text-black'>
                      {exp.company}
                    </h3>
                    <p
                      className=' font-medium text-lg mt-1'
                      style={{ color: "var(--color-classic-taupe)" }}
                    >
                      {exp.location}
                    </p>
                    <p className='text-black font-medium mt-2'>{exp.period}</p>
                  </div>

                  {/* Círculo Central (Punto de la línea de tiempo) */}
                  <div className='absolute left-1/2 -translate-x-1/2 top-2 hidden md:flex items-center justify-center z-10'>
                    <div className='w-10 h-10 rounded-full border-2 border-dashed border-black flex items-center justify-center bg-[#F5F0E8]'>
                      <div
                        className='w-6 h-6 rounded-full'
                        style={{ backgroundColor: exp.dotColor }}
                      />
                    </div>
                  </div>

                  {/* Lado Derecho: Rol y Descripción */}
                  <div className='md:text-left'>
                    <h3 className='text-2xl md:text-3xl font-bold text-black'>
                      {exp.role}
                    </h3>
                    <p className='text-black mt-4 leading-relaxed max-w-md'>
                      {exp.description}
                    </p>
                  </div>

                  {/* Separador visual para Mobile */}
                  <div className='w-full h-px bg-[#C5B49D] md:hidden' />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* --- Servicios sección --- */}
      <section className='relative w-full'>
        <div className='w-full absolute -top-15 left-0'>
          <motion.div className='md:hidden'>
            <WaveDivider waves={4} fillColor='#443A35' />
          </motion.div>
          <motion.div className='hidden md:block lg:hidden'>
            <WaveDivider waves={5} fillColor='#443A35' />
          </motion.div>
          <motion.div className='hidden lg:block'>
            <WaveDivider waves={9} fillColor='#443A35' />
          </motion.div>
        </div>
        <section
          className='py-24 px-6 md:px-12 text-white overflow-hidden'
          style={{ backgroundColor: "var(--color-umber)" }}
        >
          <div className='max-w-7xl mx-auto'>
            <div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-4'>
              <h2 className='text-5xl md:text-7xl font-bold tracking-tight'>
                My <span className='text-[#C5B49D]'>Services</span>
              </h2>
              <p className='sm:max-w-xs  lg:max-w-md text-lg font-light leading-relaxed'>
                Web and mobile development, intuitive design, and effective
                landing pages.
              </p>
            </div>

            {/* ================= CAROUSEL ================= */}
            <div className='relative'>
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className='
              overflow-x-auto lg:overflow-hidden
              scroll-smooth
              snap-x snap-mandatory
              scrollbar-hide
              px-2
            '
              >
                <motion.div
                  className='flex gap-8'
                  animate={
                    typeof window !== "undefined" && window.innerWidth >= 1024
                      ? { x: `calc(-${currentIndex * (100 / itemsToShow)}%)` }
                      : {}
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className='
                    min-w-full
                    sm:min-w-[calc(50%-16px)]
                    lg:min-w-[calc(33.333%-22px)]
                    snap-start
                    pt-2
                  '
                    >
                      {/* ================= CARD ================= */}
                      <motion.div className='relative group w-full max-w-[400px] mx-auto'>
                        {/* Contenedor Principal (Glassmorphism) */}
                        <div
                          className='rounded-[37px] border border-white/20 bg-white/5 backdrop-blur-sm pt-8 h-[420px] md:h-[480px] lg:h-[520px] flex flex-col relative overflow-hidden'
                          style={{ clipPath: "url(#figmaCardClip)" }}
                        >
                          {/* Título y Separador */}
                          <div className='px-8'>
                            <h3 className='text-3xl font-semibold text-white'>
                              {service.title}
                            </h3>
                            <div className='w-full h-[1px] bg-white/10 mt-6 mb-8' />
                          </div>

                          {/* Contenedor de Imágenes */}
                          <div className='relative flex-1 flex flex-col items-center '>
                            <div className='absolute h-64 w-[75%] top-4 bg-white/10 rounded-[30px] z-0 opacity-40' />
                            <div className='absolute h-64 w-[85%] top-10 bg-white/20 rounded-[30px] z-10 opacity-60' />

                            {/* Imagen con el recorte exacto del SVG */}
                            <div
                              className='relative mt-auto h-80 w-full z-20 overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]'
                              style={{ clipPath: "url(#figmaCardClip)" }}
                            >
                              <div
                                className={`w-full h-full ${service.color} flex items-center justify-center`}
                              >
                                <Image
                                  src={service.image}
                                  alt={service.title}
                                  fill
                                  className='object-cover'
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Botón Circular - Ajustado al espacio del recorte (287px, 375px) */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.9 }}
                          className='absolute bottom-0 right-0 w-[125px] h-[125px] rounded-full bg-[#C5B49D] flex items-center justify-center text-[#443A35] z-30 border-[12px] border-[#443A35] translate-x-[5%] translate-y-[5%]'
                        >
                          <svg
                            width='36'
                            height='36'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='3'
                          >
                            <line x1='7' y1='17' x2='17' y2='7' />
                            <polyline points='7 7 17 7 17 17' />
                          </svg>
                        </motion.button>

                        {/* SVG MASK DEFINITIVA (Extraída de tu código) */}
                        <svg width='0' height='0' className='absolute'>
                          <defs>
                            <clipPath
                              id='figmaCardClip'
                              clipPathUnits='objectBoundingBox'
                            >
                              <path d='M0,0.073 V0.927 C0,0.967,0.04,1,0.089,1 H0.602 C0.652,1,0.692,0.967,0.691,0.926 L0.69,0.877 C0.689,0.801,0.763,0.739,0.856,0.739 H0.911 C0.96,0.739,1,0.707,1,0.666 V0.073 C1,0.033,0.96,0,0.911,0 H0.089 C0.04,0,0,0.033,0,0.073 Z' />
                            </clipPath>
                          </defs>
                        </svg>
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* ================= DOTS ================= */}
              <div className='flex justify-center gap-3 mt-12'>
                {Array.from({ length: totalDots }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleDotClick(i)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      currentIndex === i
                        ? "w-10 bg-[#C5B49D]"
                        : "w-3 bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </section>
      {/* --- Sobre mi sección --- */}

      <section className=' py-20 px-6 md:px-12'>
        <div className='max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12'>
          <div className='w-full md:w-1/2 flex justify-center'>
            <div className='relative w-full aspect-square max-w-[450px] overflow-hidden rounded-[80px]'>
              <Image
                src='/home/background-about-me.jpeg'
                alt='Profile'
                layout='fill'
                objectFit='cover'
                className='hover:scale-105 transition-transform duration-500'
              />
            </div>
          </div>

          {/* Lado Derecho: Contenido de texto y stats */}
          <div className='w-full md:w-1/2 space-y-8'>
            <div className='space-y-4'>
              <h2 className='text-5xl md:text-6xl font-bold'>
                Why{" "}
                <span style={{ color: "var(--color-classic-taupe)" }}>
                  Hire me?
                </span>
              </h2>
              <p className='text-lg  leading-relaxed max-w-lg'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                lacus nunc, posuere in justo vulputate, bibendum sodales.
              </p>
            </div>

            {/* Estadísticas */}
            <div className='grid grid-cols-2 gap-8'>
              <div className='space-y-1'>
                <h3 className='text-4xl font-bold '>450+</h3>
                <p className='text-[#C5B49D] font-medium '>Project Completed</p>
              </div>
              <div className='space-y-1'>
                <h3 className='text-4xl font-bold '>450+</h3>
                <p className='text-[#C5B49D] font-medium '>Project Completed</p>
              </div>
            </div>

            {/* Botón */}
            <div className='pt-4'>
              <button className='cursor-pointer border-2 border-black text-black px-12 py-4 rounded-3xl text-xl font-bold hover:bg-[#1A1A1A] hover:text-white transition-all duration-300'>
                Hire me
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className='max-w-7xl mx-auto px-4 py-12 font-sans '>
        {/* Header */}
        <div className='flex justify-between items-end mb-10'>
          <h2 className='text-4xl md:text-6xl font-bold leading-tight'>
            Lets have a look at <br />
            <span className='text-[#c4b5a2]'>my Portfolio</span>
          </h2>
          <button className='hidden md:block bg-[#c4b5a2] text-white px-8 py-3 rounded-full font-medium hover:bg-[#b3a491] transition-colors'>
            See All
          </button>
        </div>

        {/* Slider Area */}
        <div className='relative overflow-hidden group'>
          <div className='flex gap-6 transition-transform duration-500 ease-in-out'>
            {[1, 2].map((item) => (
              <div
                key={item}
                className='min-w-full md:min-w-[48%] relative rounded-[2rem] overflow-hidden shadow-sm'
              >
                <img
                  src={projects[0].image}
                  alt='Project Preview'
                  className='w-full h-[300px] md:h-[450px] object-cover'
                />
                <div className='absolute bottom-8 left-8'>
                  <h3 className='text-white text-5xl font-bold opacity-90 tracking-tight'>
                    Lirante
                  </h3>
                </div>
                {/* Botón flotante en la imagen */}
                <div className='absolute top-6 right-6 bg-white/80 backdrop-blur-sm p-3 rounded-full cursor-pointer hover:bg-white transition-all'>
                  <ChevronRight className='w-6 h-6 ' />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className='flex justify-center gap-2 mt-8'>
          {[0, 1, 2, 3].map((dot) => (
            <span
              key={dot}
              className={`h-2 rounded-full transition-all duration-300 ${
                dot === 0 ? "w-8 bg-[#c4b5a2]" : "w-2 bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* Categories / Tags */}
        <div className='flex flex-wrap justify-center gap-3 mt-10'>
          {categories.map((cat) => (
            <button
              key={cat}
              className='px-6 py-2.5 rounded-full bg-[#eeeadd]  text-sm font-medium hover:bg-[#e4dfcf] transition-colors'
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Info Section */}
        <div className='mt-12 text-center max-w-3xl mx-auto'>
          <div className='flex items-center justify-center gap-4 mb-4'>
            <h3 className='text-3xl md:text-4xl font-bold'>
              {projects[0].title}
            </h3>
            <div className='bg-[#c4b5a2] p-2 rounded-full text-white'>
              <ArrowUpRight size={24} />
            </div>
          </div>
          <p className=' leading-relaxed text-sm md:text-base'>
            {projects[0].description}
          </p>
        </div>
      </section>
    </main>
  );
}
