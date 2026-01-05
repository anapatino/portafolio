"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import WaveDivider from "./components/common/WaverDivider";
import AlertCard, { AlertType } from "./components/common/AlertCard";
import {
  Mail,
  Star,
  Award,
  ShieldCheck,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);
  const scrollRef = useRef<HTMLDivElement>(null);
  const portfolioScrollRef = useRef<HTMLDivElement>(null);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [alert, setAlert] = useState<{
    type: AlertType;
    title: string;
    message: string;
    isVisible: boolean;
  }>({
    type: "success",
    title: "",
    message: "",
    isVisible: false,
  });

  const showAlert = (type: AlertType, title: string, message: string) => {
    setAlert({ type, title, message, isVisible: true });
    // Auto-close después de 5 segundos
    setTimeout(() => {
      setAlert((prev) => ({ ...prev, isVisible: false }));
    }, 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      showAlert(
        "warning",
        "Missing Information",
        "Please enter your email address."
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showAlert(
        "error",
        "Invalid Email",
        "Please enter a valid email address."
      );
      return;
    }

    const messageContent = `
Someone is interested in your service and has provided their email:

Email: ${email}

Please reach out to them to proceed further.
`;

    const payload = { message: messageContent };

    try {
      const response = await fetch("https://formspree.io/f/xrebrjyo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        showAlert(
          "success",
          "Message Sent!",
          "Your email has been sent successfully. We'll get back to you soon!"
        );
        setEmail("");
      } else {
        showAlert(
          "error",
          "Submission Failed",
          "Failed to send the email. Please try again."
        );
      }
    } catch (err) {
      showAlert(
        "error",
        "Error Occurred",
        `An error occurred. Please try again.`
      );
    }
  };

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
      dotColor: "#1A1A1A", // Negro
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

  const services = [
    {
      title: "UI/ UX Design",
      image: "/home/ui-preview.png",

      color: "bg-[#1A1A1A]",
    },
    {
      title: "Web Apps",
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
      image: "/home/mobile-design-preview.png",
      color: "bg-[#1A1A1A]",
    },
  ];

  const marqueeItems = [
    "UX Design",
    "App Design",
    "Dashboard",
    "Wireframe",
    "User Research",
    "Web Design",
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

  // Manejo de scroll horizontal con rueda del mouse y arrastre para Portfolio
  useEffect(() => {
    const portfolioContainer = portfolioScrollRef.current;
    if (!portfolioContainer) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;
    let hasMoved = false;

    // Funcionalidad de arrastrar con el mouse (drag to scroll)
    const handleMouseDown = (e: MouseEvent) => {
      // Solo permitir arrastrar en web (pantallas medianas y grandes)
      if (window.innerWidth >= 640) {
        isDown = true;
        hasMoved = false;
        portfolioContainer.style.cursor = "grabbing";
        portfolioContainer.style.userSelect = "none";
        startX = e.pageX - portfolioContainer.offsetLeft;
        scrollLeft = portfolioContainer.scrollLeft;
      }
    };

    const handleMouseLeave = () => {
      isDown = false;
      hasMoved = false;
      portfolioContainer.style.cursor = "grab";
      portfolioContainer.style.userSelect = "";
    };

    const handleMouseUp = () => {
      if (hasMoved) {
        // Prevenir clicks durante un breve periodo después del arrastre
        setTimeout(() => {
          hasMoved = false;
        }, 100);
      } else {
        hasMoved = false;
      }
      isDown = false;
      portfolioContainer.style.cursor = "grab";
      portfolioContainer.style.userSelect = "";
    };

    const handleClick = (e: MouseEvent) => {
      if (hasMoved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      const x = e.pageX - portfolioContainer.offsetLeft;
      const walk = (x - startX) * 2; // Velocidad del scroll

      if (Math.abs(walk) > 3) {
        hasMoved = true;
        e.preventDefault();
        portfolioContainer.scrollLeft = scrollLeft - walk;
      }
    };

    // Funcionalidad de scroll con rueda del mouse
    const handleWheel = (e: WheelEvent) => {
      // Solo aplicar en web (pantallas medianas y grandes)
      if (window.innerWidth >= 640) {
        // Prevenir scroll vertical cuando hay scroll horizontal disponible
        const canScrollHorizontal =
          portfolioContainer.scrollWidth > portfolioContainer.clientWidth;

        if (canScrollHorizontal) {
          const maxScroll =
            portfolioContainer.scrollWidth - portfolioContainer.clientWidth;
          const currentScroll = portfolioContainer.scrollLeft;

          // Si estamos al inicio o al final, permitir scroll vertical normal
          if (
            (currentScroll <= 0 && e.deltaY < 0) ||
            (currentScroll >= maxScroll && e.deltaY > 0)
          ) {
            return; // Permitir scroll vertical normal
          }

          // Convertir scroll vertical en horizontal
          e.preventDefault();
          portfolioContainer.scrollLeft += e.deltaY;
        }
      }
    };

    // Agregar estilos iniciales
    portfolioContainer.style.cursor = "grab";

    // Event listeners
    portfolioContainer.addEventListener("mousedown", handleMouseDown);
    portfolioContainer.addEventListener("mouseleave", handleMouseLeave);
    portfolioContainer.addEventListener("mouseup", handleMouseUp);
    portfolioContainer.addEventListener("mousemove", handleMouseMove);
    portfolioContainer.addEventListener("click", handleClick, true); // Use capture phase
    portfolioContainer.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      portfolioContainer.removeEventListener("mousedown", handleMouseDown);
      portfolioContainer.removeEventListener("mouseleave", handleMouseLeave);
      portfolioContainer.removeEventListener("mouseup", handleMouseUp);
      portfolioContainer.removeEventListener("mousemove", handleMouseMove);
      portfolioContainer.removeEventListener("click", handleClick, true);
      portfolioContainer.removeEventListener("wheel", handleWheel);
    };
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
      id: 2,
      title:
        "Pegi - Information system for the management of degree processes in the system engineering program of the Universidad Popular del Cesar",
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
  ];

  return (
    <main className='w-full '>
      {/* --- Presentacion sección --- */}
      <section className=' min-h-screen pt-10 sm:pt-12 pb-20 text-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* --- Títulos Principales --- */}
          <div className='text-center mb-16'>
            <div className='relative flex justify-center items-center mb-6'>
              <motion.div
                className='relative'
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span
                  className='block px-4 py-1 rounded-full border-1 border-black  text-black text-md font-bold shadow-sm'
                  style={{ fontFamily: "Urbanist, poppins" }}
                >
                  Hello!
                </span>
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
              </motion.div>
            </div>
            <motion.h1
              className='text-6xl sm:text-7xl lg:text-8xl font-serif font-extrabold  mt-2'
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              I&apos;m{" "}
              <span style={{ color: "var(--color-classic-taupe)" }}>Ana</span>,
            </motion.h1>
            <motion.h2
              className='text-4xl sm:text-5xl lg:text-6xl font-bold '
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Frontend Developer
            </motion.h2>
          </div>

          <div className='flex flex-col lg:flex-row items-center justify-center  lg:items-start lg:space-x-12 max-w-5xl mx-auto'>
            <motion.div
              className='w-[80%] sm:w-[60%]  lg:w-[30%] mb-10 lg:mb-0 mt-10  order-2 lg:order-1 text-center lg:text-left '
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <blockquote className='flex flex-row lg:flex-col items-center lg:items-start'>
                <span className='mb-0 text-7xl font-serif hidden sm:block'>
                  “
                </span>
                <p className='ml-2  md:-mt-12 lg:ml-0 lg:mt-0   text-lg'>
                  Proactive and dynamic problem solver, efficiently handling
                  multiple tasks successfully.
                </p>
              </blockquote>
            </motion.div>

            <motion.div
              className='relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full  shadow-2xl order-1 lg:order-2 mb-14 sm:mb-10'
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <Image
                src={"/home/background-anape.jpeg"}
                alt='Ana, Frontend Developer'
                layout='fill'
                objectFit='cover'
                className='rounded-full'
              />

              <div className='absolute inset-x-0 -bottom-4 flex justify-center z-10 pointer-events-auto'>
                <div
                  className='flex items-center rounded-full p-1.5 transition-all duration-300 backdrop-blur-md border border-white/20'
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    boxShadow: `
            0 0 0 1px rgba(255, 255, 255, 0.1), 
            0 8px 32px 0 rgba(0, 0, 0, 0.36)
          `,
                  }}
                >
                  <a
                    href='/resume.pdf'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='min-w-[150px] group flex items-center justify-center h-10 px-8 rounded-full font-medium text-lg transition-all duration-300 hover:brightness-110 active:scale-95'
                    style={{
                      backgroundColor: "var(--color-classic-taupe)",
                      color: "white",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    }}
                  >
                    Resume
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
                    href='#contact'
                    className='min-w-[150px] flex items-center justify-center h-10 px-10 rounded-full font-medium text-lg text-white transition-all duration-300 hover:bg-white/10 active:scale-95'
                  >
                    Hire me
                  </a>
                </div>
              </div>
            </motion.div>

            {/* 3. Experiencia y Estrellas */}
            <motion.div
              className='lg:w-[25%] text-center lg:text-right order-3 lg:order-3 mt-2 lg:mt-10'
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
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
              <h3 className='text-5xl font-extrabold text-black'>3 Years</h3>
              <p className='text-lg '>Experience</p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* --- Experiencia sección --- */}
      <section className=' py-20 px-6 md:px-10 overflow-hidden'>
        <div className='max-w-6xl mx-auto'>
          {/* Título de la sección */}
          <motion.h2
            className='text-4xl md:text-6xl font-bold text-center mb-16 flex justify-center items-center gap-4'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className='text-black'>My Work</span>
            <span
              className='  font-medium'
              style={{ color: "var(--color-classic-taupe)" }}
            >
              Experience
            </span>
          </motion.h2>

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
                    <span
                      className='text-black font-medium mt-2'
                      style={{ fontFamily: "Poppins, sans-serif" }}
                    >
                      {exp.period}
                    </span>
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
            <motion.div
              className='flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-4'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className='text-5xl md:text-7xl font-bold tracking-tight'>
                My <span className='text-[#C5B49D]'>Services</span>
              </h2>
              <p className='sm:max-w-xs  lg:max-w-md text-lg font-light leading-relaxed'>
                Web and mobile development, intuitive design, and effective
                landing pages.
              </p>
            </motion.div>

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
          <motion.div
            className='w-full md:w-1/2 flex justify-center'
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className='relative w-full aspect-square max-w-[450px] overflow-hidden rounded-[80px]'>
              <Image
                src='/home/background-about-me.jpeg'
                alt='Profile'
                layout='fill'
                objectFit='cover'
                className='hover:scale-105 transition-transform duration-500'
              />
            </div>
          </motion.div>

          {/* Lado Derecho: Contenido de texto y stats */}
          <motion.div
            className='w-full md:w-1/2 space-y-8'
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className='space-y-4'>
              <h2 className='text-5xl md:text-6xl font-bold'>
                Why{" "}
                <span style={{ color: "var(--color-classic-taupe)" }}>
                  Hire me?
                </span>
              </h2>
              <p className='text-lg  leading-relaxed max-w-lg'>
                My experience working in international environments allows me to
                quickly adapt to global standards and successfully manage
                multiple tasks simultaneously. I have demonstrated a strong
                commitment to delivering results, leading projects from
                conception to final deployment in diverse sectors.
              </p>
            </div>

            {/* Estadísticas */}
            <div className='grid grid-cols-2 gap-8'>
              <motion.div
                className='space-y-1'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className='text-4xl font-bold '>3+ Years</h3>
                <p
                  className='text-[#C5B49D] font-medium '
                  style={{ fontFamily: " poppins" }}
                >
                  Experience
                </p>
              </motion.div>
              <motion.div
                className='space-y-1'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h3 className='text-4xl font-bold '>Global Reach</h3>
                <p
                  className='text-[#C5B49D] font-medium '
                  style={{ fontFamily: " poppins" }}
                >
                  UK-based projects
                </p>
              </motion.div>
            </div>

            {/* Botón */}
            <motion.div
              className='pt-4'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <a
                href='#contact'
                className='inline-block cursor-pointer border-2 border-black text-black px-12 py-4 rounded-3xl text-xl font-bold hover:bg-[#1A1A1A] hover:text-white transition-all duration-300'
              >
                Hire me
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <section className='max-w-7xl mx-auto px-4 py-12 font-sans'>
        {/* Header */}
        <motion.div
          className='flex justify-between items-end mb-10'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className='text-4xl md:text-6xl font-bold leading-tight'>
            Lets have a look at <br />
            <span className='text-[#c4b5a2]'>my Portfolio</span>
          </h2>
          <button className='cursor-pointer hidden md:block bg-[#c4b5a2] text-white px-8 py-3 rounded-full font-medium hover:bg-[#b3a491] transition-colors'>
            See All
          </button>
        </motion.div>

        {/* Slider Area - Ahora es un contenedor con scroll horizontal natural */}
        <div className='relative group mb-8'>
          <div
            ref={portfolioScrollRef}
            className='flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x scroll-smooth'
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                onClick={() => setSelectedProjectIndex(index)} // Solo cambia la info de abajo
                whileTap={{ scale: 0.98 }}
                className={`min-w-[85%] md:min-w-[48%] snap-center relative rounded-[2rem] overflow-hidden shadow-sm cursor-pointer border-4 transition-all duration-300 ${
                  selectedProjectIndex === index
                    ? "border-[#c4b5a2] opacity-100"
                    : "border-transparent opacity-70 hover:opacity-90"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className='w-full h-[300px] md:h-[450px] object-cover'
                />
                <div className='absolute bottom-8 left-8'>
                  <h3 className='text-white text-5xl font-bold opacity-90 tracking-tight'>
                    {project.shortName}
                  </h3>
                </div>

                {/* Indicador visual de "Seleccionado" */}
                {selectedProjectIndex === index && (
                  <motion.div
                    layoutId='activeIndicator'
                    className='absolute top-6 right-6 bg-[#c4b5a2] text-white p-3 rounded-full'
                  >
                    <ChevronRight className='w-6 h-6' />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pagination Dots (Opcional, actúan como selectores rápidos) */}
        <div className='flex justify-center gap-2 mb-10'>
          {projects.map((_, dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => setSelectedProjectIndex(dotIndex)}
              className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
                dotIndex === selectedProjectIndex
                  ? "w-8 bg-[#c4b5a2]"
                  : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Info Container - Aquí es donde ocurre la magia del cambio */}
        <div className='min-h-[250px]'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={selectedProjectIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className='text-center max-w-3xl mx-auto'
            >
              {/* Categories Dinámicas */}
              <div className='flex flex-wrap justify-center gap-3 mb-8'>
                {projects[selectedProjectIndex].categories.map((cat) => (
                  <span
                    key={cat}
                    className='px-6 py-2 rounded-full bg-[#eeeadd] text-sm font-medium text-[#443A35]'
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Project Info */}
              <div className='flex items-center justify-center gap-4 mb-4'>
                <h3 className='text-3xl md:text-4xl font-bold'>
                  {projects[selectedProjectIndex].title}
                </h3>
                <a href={projects[selectedProjectIndex].link}>
                  <motion.div
                    whileHover={{ rotate: 45 }}
                    className='bg-[#c4b5a2] p-2 rounded-full text-white cursor-pointer'
                  >
                    <ArrowUpRight size={24} />
                  </motion.div>
                </a>
              </div>
              <p className='leading-relaxed text-sm md:text-base '>
                {projects[selectedProjectIndex].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id='contact' className=' pt-12 overflow-hidden'>
        {/* --- Contenido Principal --- */}
        <div className='max-w-7xl mx-auto px-4 text-center mb-20'>
          <motion.h2
            className='text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A] mb-4'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            Have an Awesome Project <br />
            Idea? <span className='text-[#C5B49D]'>Get in Touch</span>
          </motion.h2>

          {/* --- Input de Email --- */}
          <motion.div
            className='relative max-w-2xl mx-auto mt-12'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit}>
              <div className='flex items-center bg-white border border-[#E5E0D8] rounded-full p-2 pl-4 shadow-sm'>
                <div className='bg-[#FDEEDC] p-2 rounded-full hidden sm:block'>
                  <Mail className='w-5 h-5 text-[#C5B49D]' />
                </div>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Enter Email Address'
                  className='flex-1 px-4 bg-transparent outline-none text-gray-700 placeholder-gray-400'
                />
                <button
                  type='submit'
                  className=' cursor-pointer bg-[#C5B49D] text-white px-8 py-3 rounded-full font-medium hover:bg-[#b3a491] transition-colors'
                >
                  Send
                </button>
              </div>
            </form>
          </motion.div>

          {/* --- Stats / Badges --- */}
          <motion.div
            className=' flex flex-wrap justify-center items-center gap-6 md:gap-12 mt-10 text-sm font-medium text-gray-600'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div
              className='flex items-center gap-2'
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <Star className='w-4 h-4 fill-current text-black' />
              <span className='text-black' style={{ fontFamily: " poppins" }}>
                4.9/5 Average Ratings
              </span>
            </motion.div>
            <motion.div
              className='flex items-center gap-2'
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              <Award className='w-4 h-4 text-black' />
              <span className='text-black' style={{ fontFamily: " poppins" }}>
                25+ Winning Awards
              </span>
            </motion.div>
            <motion.div
              className='flex items-center gap-2'
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <ShieldCheck className='w-4 h-4 text-black' />
              <span className='text-black' style={{ fontFamily: " poppins" }}>
                Certified Product Designer
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* --- Cinta Infinita (Marquee) --- */}
        <div className='relative py-10'>
          {/* Fondo Café de la cinta */}
          <div className='absolute inset-0 bg-[#C5B49D] -skew-y-2 translate-y-4' />

          {/* Cinta Blanca */}
          <div className='relative bg-white border-y border-gray-200 py-6 -rotate-2 overflow-hidden flex'>
            <motion.div
              className='flex whitespace-nowrap gap-12 items-center'
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 20,
                repeat: Infinity,
              }}
            >
              {/* Duplicamos los items para que el loop sea infinito visualmente */}
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <div key={index} className='flex items-center gap-12'>
                  <h3 className='text-3xl md:text-5xl font-bold text-black  tracking-tighter italic'>
                    {item}
                  </h3>
                  <span className='text-3xl text-[#C5B49D] opacity-40'>✦</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Alert Card */}
      <AlertCard
        type={alert.type}
        title={alert.title}
        message={alert.message}
        isVisible={alert.isVisible}
        onClose={() => setAlert((prev) => ({ ...prev, isVisible: false }))}
      />
    </main>
  );
}
