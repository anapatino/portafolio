"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getPortfolioData } from "@/app/data/portfolioData";
import { useLanguage } from "@/app/context/LanguageContext";
import { getTranslations } from "@/app/data/translations";

export default function Project() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const { projects } = getPortfolioData(lang);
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
              {t.projectsPage.titleFirst}{" "}
              <span style={{ color: "#C5B49D" }}>{t.projectsPage.titleSecond}</span>
            </h1>
            <p className='text-lg max-w-2xl mx-auto leading-relaxed'>
              {t.projectsPage.subtitle}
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
                <Link
                  href={`/projects/${project.slug}`}
                  className='block h-full rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-4 border-transparent group-hover:border-[#c4b5a2] bg-white'
                >
                  <div className='h-full flex flex-col'>
                    {/* Image */}
                    <div className='relative h-[340px] md:h-[420px] overflow-hidden'>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className='object-cover group-hover:scale-105 transition-transform duration-500'
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent' />

                      {/* Project Name */}
                      <div className='absolute bottom-8 left-8 right-8'>
                        <span className='inline-block text-xs uppercase tracking-wider text-[#E4DCC0] font-semibold mb-1'>
                          {project.period} · {project.role}
                        </span>
                        <h2 className='text-white text-4xl md:text-5xl font-bold opacity-95 tracking-tight'>
                          {project.shortName}
                        </h2>
                      </div>

                      {/* Arrow Icon */}
                      <div
                        className='absolute top-6 right-6 bg-[#c4b5a2] text-white p-3 rounded-full opacity-90 group-hover:opacity-100 transition-all group-hover:scale-110'
                        aria-hidden='true'
                      >
                        <ArrowUpRight size={24} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className='p-6 bg-white flex-1 flex flex-col justify-between'>
                      <div>
                        <h3 className='text-2xl font-bold mb-3 text-[#1A1A1A]'>
                          {project.title}
                        </h3>
                        <p className='mb-4 leading-relaxed text-[#443A35] line-clamp-3'>
                          {project.description}
                        </p>
                      </div>
                      <div className='space-y-4'>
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
                        <div className='pt-2 flex items-center gap-2 text-sm font-semibold text-[#443A35] group-hover:text-[#C5B49D] transition-colors'>
                          <span>{t.projectsPage.viewFull}</span>
                          <ArrowUpRight size={16} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
