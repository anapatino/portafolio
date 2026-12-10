"use client";
import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Images,
  X,
} from "lucide-react";
import {
  getPortfolioData,
  ProjectGalleryPhoto,
  ProjectItem,
} from "@/app/data/portfolioData";
import { useLanguage } from "@/app/context/LanguageContext";
import { getTranslations } from "@/app/data/translations";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { lang } = useLanguage();
  const { projects } = getPortfolioData(lang);
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const prevProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <ProjectDetailTemplate
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}

function ProjectDetailTemplate({
  project,
  prevProject,
  nextProject,
}: {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const [lightboxPhoto, setLightboxPhoto] =
    useState<ProjectGalleryPhoto | null>(null);

  return (
    <main className='min-h-screen pt-24 pb-20'>
      <article className='max-w-6xl mx-auto px-6 md:px-12'>
        {/* Top Navigation */}
        <motion.div
          className='flex flex-wrap items-center justify-between gap-4 mb-10'
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href='/projects'
            className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#C5B49D]/40 text-sm font-semibold text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors shadow-sm'
          >
            <ArrowLeft size={16} />
            {t.projectDetail.backToPortfolio}
          </Link>

          <div className='flex flex-wrap gap-2'>
            {project.categories.map((cat) => (
              <span
                key={cat}
                className='px-4 py-1.5 rounded-full bg-[#eeeadd] text-xs font-semibold text-[#443A35]'
              >
                {cat}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Header */}
        <motion.header
          className='mb-10'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className='inline-block px-4 py-1.5 rounded-full bg-[#C5B49D] text-white text-xs font-bold uppercase tracking-widest mb-4'>
            {project.shortName}
          </span>
          <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-[#1A1A1A] leading-tight mb-6'>
            {project.title}
          </h1>

          {/* Metadata */}
          <div className='flex flex-wrap items-center gap-6 text-sm sm:text-base text-[#443A35] pb-6 border-b border-[#C5B49D]/30'>
            <div className='flex items-center gap-2'>
              <Briefcase size={18} className='text-[#C5B49D]' />
              <span className='font-semibold'>{project.role}</span>
            </div>
            <div className='flex items-center gap-2'>
              <Building2 size={18} className='text-[#C5B49D]' />
              <span>{project.organization}</span>
            </div>
            <div className='flex items-center gap-2'>
              <Calendar size={18} className='text-[#C5B49D]' />
              <span>{project.period}</span>
            </div>
          </div>

          {/* Optional External Links */}
          {(project.liveUrl || project.repoUrl) && (
            <div className='flex flex-wrap gap-3 mt-5'>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1A1A] text-white text-sm font-semibold hover:bg-[#C5B49D] transition-colors'
                >
                  {t.projectDetail.liveProject}
                  <ExternalLink size={15} />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#1A1A1A] text-[#1A1A1A] text-sm font-semibold hover:bg-[#1A1A1A] hover:text-white transition-colors'
                >
                  {t.projectDetail.sourceCode}
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          )}
        </motion.header>

        {/* Hero Cover Image */}
        <motion.div
          className='relative h-[280px] sm:h-[420px] md:h-[520px] w-full rounded-[2rem] overflow-hidden shadow-lg border border-[#C5B49D]/30 mb-12'
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className='object-cover'
          />
        </motion.div>

        {/* Overview & Challenge / Solution */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12'>
          <div className='lg:col-span-2 space-y-8'>
            <section className='bg-white rounded-3xl p-8 shadow-sm border border-[#C5B49D]/20'>
              <h2 className='text-2xl font-bold text-[#1A1A1A] mb-4'>
                {t.projectDetail.overview}
              </h2>
              <p className='text-[#443A35] leading-relaxed text-base sm:text-lg'>
                {project.description}
              </p>
            </section>

            {(project.challenge || project.solution) && (
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {project.challenge && (
                  <section className='bg-white rounded-3xl p-7 shadow-sm border border-[#C5B49D]/20'>
                    <h3 className='text-xl font-bold text-[#1A1A1A] mb-3'>
                      {t.projectDetail.challenge}
                    </h3>
                    <p className='text-sm sm:text-base text-[#443A35] leading-relaxed'>
                      {project.challenge}
                    </p>
                  </section>
                )}
                {project.solution && (
                  <section className='bg-white rounded-3xl p-7 shadow-sm border border-[#C5B49D]/20'>
                    <h3 className='text-xl font-bold text-[#1A1A1A] mb-3'>
                      {t.projectDetail.solution}
                    </h3>
                    <p className='text-sm sm:text-base text-[#443A35] leading-relaxed'>
                      {project.solution}
                    </p>
                  </section>
                )}
              </div>
            )}

            {/* Key Highlights */}
            {project.highlights.length > 0 && (
              <section className='bg-white rounded-3xl p-8 shadow-sm border border-[#C5B49D]/20'>
                <h2 className='text-2xl font-bold text-[#1A1A1A] mb-5'>
                  {t.projectDetail.highlights}
                </h2>
                <ul className='space-y-4'>
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className='flex items-start gap-3 text-[#443A35] leading-relaxed'
                    >
                      <CheckCircle2
                        size={20}
                        className='text-[#C5B49D] shrink-0 mt-0.5'
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Custom Extra Sections (if added per project) */}
            {project.extraSections &&
              project.extraSections.map((sec, idx) => (
                <section
                  key={idx}
                  className='bg-white rounded-3xl p-8 shadow-sm border border-[#C5B49D]/20'
                >
                  <h2 className='text-2xl font-bold text-[#1A1A1A] mb-4'>
                    {sec.title}
                  </h2>
                  <p className='text-[#443A35] leading-relaxed'>
                    {sec.content}
                  </p>
                </section>
              ))}
          </div>

          {/* Sidebar: Tech Stack */}
          <aside className='space-y-6'>
            <div className='bg-white rounded-3xl p-8 shadow-sm border border-[#C5B49D]/20 sticky top-28'>
              <h2 className='text-xl font-bold text-[#1A1A1A] mb-4'>
                {t.projectDetail.techStack}
              </h2>
              <div className='flex flex-wrap gap-2'>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className='px-4 py-2 rounded-full bg-[#FFF6EE] border border-[#C5B49D]/40 text-xs sm:text-sm font-medium text-[#443A35]'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Photo Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className='mb-16'>
            <div className='flex items-center gap-3 mb-6'>
              <Images size={28} className='text-[#C5B49D]' />
              <h2 className='text-3xl font-bold text-[#1A1A1A]'>
                {t.projectDetail.galleryFirst}{" "}
                <span className='text-[#C5B49D]'>{t.projectDetail.gallerySecond}</span>
              </h2>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {project.gallery.map((photo, idx) => (
                <button
                  key={idx}
                  type='button'
                  onClick={() => setLightboxPhoto(photo)}
                  className='group text-left bg-white rounded-3xl overflow-hidden shadow-sm border border-[#C5B49D]/30 hover:shadow-xl transition-all cursor-pointer'
                >
                  <div className='relative h-64 sm:h-72 w-full overflow-hidden'>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className='object-cover group-hover:scale-105 transition-transform duration-500'
                    />
                  </div>
                  {photo.caption && (
                    <div className='p-4 text-sm font-medium text-[#443A35]'>
                      {photo.caption}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label='Project navigation'
          className='grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-[#C5B49D]/30'
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className='group p-6 rounded-3xl bg-white border border-[#C5B49D]/30 hover:border-[#C5B49D] transition-all shadow-sm flex items-center justify-between'
          >
            <div>
              <span className='text-xs uppercase tracking-wider text-[#C5B49D] font-semibold'>
                {t.projectDetail.previousProject}
              </span>
              <h3 className='text-xl font-bold text-[#1A1A1A] mt-1 group-hover:text-[#C5B49D] transition-colors'>
                {prevProject.shortName}
              </h3>
            </div>
            <ArrowLeft
              size={22}
              className='text-[#443A35] group-hover:-translate-x-1 transition-transform'
            />
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className='group p-6 rounded-3xl bg-white border border-[#C5B49D]/30 hover:border-[#C5B49D] transition-all shadow-sm flex items-center justify-between text-right'
          >
            <ArrowRight
              size={22}
              className='text-[#443A35] group-hover:translate-x-1 transition-transform'
            />
            <div>
              <span className='text-xs uppercase tracking-wider text-[#C5B49D] font-semibold'>
                {t.projectDetail.nextProject}
              </span>
              <h3 className='text-xl font-bold text-[#1A1A1A] mt-1 group-hover:text-[#C5B49D] transition-colors'>
                {nextProject.shortName}
              </h3>
            </div>
          </Link>
        </nav>
      </article>

      {/* Lightbox for Gallery Photos */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            className='fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
          >
            <motion.div
              className='relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl'
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type='button'
                onClick={() => setLightboxPhoto(null)}
                aria-label={t.projectDetail.closePreview}
                className='absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer'
              >
                <X size={20} />
              </button>
              <div className='relative h-[60vh] w-full bg-black'>
                <Image
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  fill
                  className='object-contain'
                />
              </div>
              {lightboxPhoto.caption && (
                <p className='p-4 text-center text-sm font-medium text-[#443A35]'>
                  {lightboxPhoto.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
