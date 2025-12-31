"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main>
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
    </main>
  );
}
