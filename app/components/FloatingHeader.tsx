"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Globe } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import { getTranslations } from "@/app/data/translations";

const FloatingHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const t = getTranslations(lang);

  const navItems = [
    { name: t.nav.about, href: "/about" },
    { name: t.nav.services, href: "/services" },
    { name: t.nav.projects, href: "/projects" },
    { name: t.nav.contact, href: "/contact" },
  ];

  const switchTitle = lang === "en" ? t.nav.switchToEs : t.nav.switchToEn;
  const targetLangLabel = lang === "en" ? "ES" : "EN";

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
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium transition-colors duration-300 hover:opacity-60 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className='flex-1 flex justify-center'>
            <Link href='/'>
              <Image
                src='/logo-anape.svg'
                alt='ANAPE Logo'
                width={30}
                height={30}
                className='hover:opacity-80 transition-opacity'
              />
            </Link>
          </div>

          <div className='flex-1 flex justify-center items-center space-x-8 lg:space-x-10'>
            {navItems.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium transition-colors duration-300 hover:opacity-60 ${
                  scrolled ? "text-black" : "text-black"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <button
              type='button'
              onClick={toggleLang}
              aria-label={switchTitle}
              title={switchTitle}
              className='cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 bg-white/50 hover:bg-[#C5B49D] hover:text-white hover:border-[#C5B49D] text-black text-xs font-bold tracking-wider transition-all duration-300 active:scale-95'
            >
              <Globe size={15} />
              <span>{targetLangLabel}</span>
            </button>
          </div>
        </div>

        {/* --- MOBILE HEADER --- */}
        <div
          className={`flex md:hidden items-center justify-between rounded-full px-6 py-1 transition-all duration-500 ${
            scrolled ? scrolledClasses : defaultClasses
          }`}
          style={{ minHeight: 20 }}
        >
          <Link
            href='/'
            className={`font-bold text-xl tracking-widest uppercase ${
              scrolled ? "text-umber" : "text-umber"
            }`}
          >
            ANAPE
          </Link>

          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={toggleLang}
              aria-label={switchTitle}
              title={switchTitle}
              className='cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-black/15 bg-white/60 hover:bg-[#C5B49D] hover:text-white text-black text-xs font-bold tracking-wider transition-all active:scale-95'
            >
              <Globe size={14} />
              <span>{targetLangLabel}</span>
            </button>

            <button
              type='button'
              onClick={() => setIsOpen(true)}
              aria-label={t.nav.toggleMenu}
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
              type='button'
              aria-label={t.nav.closeMenu}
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
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className='text-5xl font-bold tracking-tighter hover:text-gray-400 transition block'
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className='mt-14 pt-8 border-t border-white/15'>
              <button
                type='button'
                onClick={() => {
                  toggleLang();
                  setIsOpen(false);
                }}
                aria-label={switchTitle}
                className='cursor-pointer inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-white/25 bg-white/10 hover:bg-[#C5B49D] hover:border-[#C5B49D] text-white text-base font-semibold transition-all'
              >
                <Globe size={18} />
                <span>
                  {lang === "en" ? "Español (ES)" : "English (EN)"}
                </span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
};

export default FloatingHeader;
