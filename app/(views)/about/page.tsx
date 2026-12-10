"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Award, GraduationCap, Code2, Languages, CheckCircle2 } from "lucide-react";
import { getPortfolioData } from "@/app/data/portfolioData";
import { useLanguage } from "@/app/context/LanguageContext";
import { getTranslations } from "@/app/data/translations";

export default function About() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const { education, certifications, skillGroups, languages } =
    getPortfolioData(lang);
  const universityTravels = t.about.travels;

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
                  {t.about.titleFirst}{" "}
                  <span style={{ color: "#C5B49D" }}>{t.about.titleSecond}</span>
                </h1>
                <p className='text-lg leading-relaxed max-w-lg'>
                  {t.about.bio}
                </p>
              </div>

              <div className='grid grid-cols-2 gap-8'>
                <div className='space-y-1'>
                  <h3 className='text-4xl font-bold'>{t.about.statYears}</h3>
                  <p className='text-[#C5B49D] font-medium'>
                    {t.about.statYearsLabel}
                  </p>
                </div>
                <div className='space-y-1'>
                  <h3 className='text-4xl font-bold'>{t.about.statGrad}</h3>
                  <p className='text-[#C5B49D] font-medium'>
                    {t.about.statGradLabel}
                  </p>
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
              {t.about.journeysFirst}{" "}
              <span className='text-[#C5B49D]'>{t.about.journeysSecond}</span>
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

      {/* --- EDUCATION & CERTIFICATIONS --- */}
      <section className='py-16 px-6 md:px-12'>
        <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10'>
          {/* Education */}
          <motion.div
            className='bg-white rounded-3xl p-8 shadow-sm border border-[#C5B49D]/20'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className='flex items-center gap-3 mb-6'>
              <GraduationCap size={32} className='text-[#C5B49D]' />
              <h2 className='text-3xl font-bold'>{t.about.educationTitle}</h2>
            </div>
            <div className='space-y-2 mb-4'>
              <span className='inline-block px-3 py-1 rounded-full bg-[#eeeadd] text-xs font-semibold text-[#443A35]'>
                {education.period}
              </span>
              <h3 className='text-2xl font-bold text-[#1A1A1A]'>
                {education.degree}
              </h3>
              <p className='text-[#C5B49D] font-semibold'>
                {education.institution}
              </p>
              <p className='text-sm text-[#443A35] font-medium'>
                {education.expectedGraduation}
              </p>
            </div>
            <ul className='space-y-2.5 mt-4'>
              {education.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className='flex items-start gap-2.5 text-sm text-[#443A35]'
                >
                  <CheckCircle2
                    size={16}
                    className='text-[#C5B49D] shrink-0 mt-0.5'
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Languages */}
            <div className='mt-8 pt-6 border-t border-[#C5B49D]/20'>
              <div className='flex items-center gap-2 mb-4'>
                <Languages size={22} className='text-[#C5B49D]' />
                <h3 className='text-xl font-bold'>{t.about.languagesTitle}</h3>
              </div>
              <div className='flex flex-wrap gap-3'>
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className='px-4 py-2 rounded-2xl bg-[#FFF6EE] border border-[#C5B49D]/30 text-sm'
                  >
                    <span className='font-bold text-[#1A1A1A]'>
                      {lang.name}
                    </span>
                    <span className='text-[#443A35]'> · {lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            className='bg-white rounded-3xl p-8 shadow-sm border border-[#C5B49D]/20'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className='flex items-center gap-3 mb-6'>
              <Award size={32} className='text-[#C5B49D]' />
              <h2 className='text-3xl font-bold'>{t.about.certificationsTitle}</h2>
            </div>
            <ul className='space-y-4'>
              {certifications.map((cert, idx) => (
                <li
                  key={idx}
                  className='flex items-start justify-between gap-4 pb-3 border-b border-gray-100 last:border-b-0 last:pb-0'
                >
                  <span className='text-sm font-medium text-[#1A1A1A]'>
                    {cert.title}
                  </span>
                  <span className='shrink-0 px-3 py-1 rounded-full bg-[#eeeadd] text-xs font-semibold text-[#443A35]'>
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* --- TECHNICAL SKILLS --- */}
      <section className='py-12 px-6 md:px-12'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex items-center gap-4 mb-10'>
            <Code2 size={36} className='text-[#C5B49D]' />
            <h2 className='text-4xl md:text-5xl font-bold'>
              {t.about.skillsFirst}{" "}
              <span className='text-[#C5B49D]'>{t.about.skillsSecond}</span>
            </h2>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                className='bg-white rounded-3xl p-6 shadow-sm border border-[#C5B49D]/20'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <h3 className='text-lg font-bold text-[#1A1A1A] mb-4'>
                  {group.category}
                </h3>
                <div className='flex flex-wrap gap-2'>
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className='px-3 py-1.5 rounded-full bg-[#FFF6EE] border border-[#C5B49D]/30 text-xs font-medium text-[#443A35]'
                    >
                      {skill}
                    </span>
                  ))}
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
