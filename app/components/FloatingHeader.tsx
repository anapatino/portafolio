"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "About", href: "/about" },
  { name: "Service", href: "/service" },
  { name: "Project", href: "/project" },
  { name: "Contact", href: "/contact" },
];

const FloatingHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Estilo de blur refinado (Vidrio oscuro/transparente)
  const scrolledClasses = "backdrop-blur-[20px] bg-vanilla/20 saturate-150 ";
  const defaultClasses = "bg-vanilla/20  text-black";

  return (
    <header className='sticky top-0 z-50 px-4 py-6 transition-all duration-500'>
      <div className='max-w-7xl mx-auto'>
        {/* --- DESKTOP HEADER --- */}
        <div
          className={`rounded-full items-center px-8 py-3 hidden md:flex transition-all duration-500 ease-in-out ${
            scrolled ? scrolledClasses : defaultClasses
          }`}
          style={{ minHeight: 64 }}
        >
          <div className='flex-1 flex justify-center space-x-12'>
            {navItems.slice(0, 2).map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors duration-300 hover:opacity-60 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className='flex-1 flex justify-center'>
            <a href="/">
                <span
              className={`font-bold text-2xl tracking-[0.2em] uppercase transition-colors duration-300 ${
                scrolled ? "text-black" : "text-black"
              }`}
              style={{ fontFamily: "Urbanist, sans-serif" }}
            >
              ANAPE
            </span>
            </a>
          
          </div>

          <div className='flex-1 flex justify-center space-x-12'>
            {navItems.slice(2).map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors duration-300 hover:opacity-60 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* --- MOBILE HEADER --- */}
        <div
          className={`flex md:hidden items-center justify-between rounded-full px-6 py-1 transition-all duration-500 ${
            scrolled ? scrolledClasses : defaultClasses
          }`}
          style={{ minHeight: 20 }}
        >
          <span
            className={`font-bold text-xl tracking-widest uppercase ${
              scrolled ? "text-umber" : "text-umber"
            }`}
          >
            ANAPE
          </span>
          <button
            onClick={() => setIsOpen(true)}
            className='p-2 transition-transform active:scale-90'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className={`h-7 w-7 ${scrolled ? "text-umber" : "text-umber"}`}
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 6h16M4 12h16M4 18h16'
              />
            </svg>
          </button>
        </div>
      </div>

      {/* --- MENU LATERAL FULL SCREEN --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className='fixed inset-0 z-[100] bg-black text-white p-8 flex flex-col justify-center'
          >
            <button
              className='absolute top-10 right-10 p-2 hover:bg-white/10 rounded-full transition'
              onClick={() => setIsOpen(false)}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-10 w-10'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M6 18L18 6M6 6l12 12'
                />
              </svg>
            </button>

            <nav className='flex flex-col space-y-10'>
              {navItems.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => setIsOpen(false)}
                  className='text-5xl font-bold tracking-tighter hover:text-gray-400 transition'
                >
                  {item.name}
                </motion.a>
              ))}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
};

export default FloatingHeader;
