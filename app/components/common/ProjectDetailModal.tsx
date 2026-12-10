"use client";
import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Calendar, Building2, Briefcase, CheckCircle2 } from "lucide-react";
import { ProjectItem } from "@/app/data/portfolioData";
import { useLanguage } from "@/app/context/LanguageContext";
import { getTranslations } from "@/app/data/translations";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className='fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role='dialog'
            aria-modal='true'
            aria-labelledby='project-modal-title'
            className='relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FFF6EE] text-[#1A1A1A] shadow-2xl border border-[#C5B49D]/40'
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label={t.projectDetail.modalClose}
              className='absolute top-5 right-5 z-20 p-2.5 rounded-full bg-white/90 hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white shadow-md transition-colors cursor-pointer'
            >
              <X size={20} />
            </button>

            {/* Hero Image */}
            <div className='relative h-64 sm:h-80 w-full overflow-hidden rounded-t-[2rem]'>
              <Image
                src={project.image}
                alt={project.title}
                fill
                className='object-cover'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent' />
              <div className='absolute bottom-6 left-6 right-16 text-white'>
                <span className='inline-block px-3 py-1 rounded-full bg-[#C5B49D] text-white text-xs font-semibold uppercase tracking-wider mb-2'>
                  {project.shortName}
                </span>
                <h2
                  id='project-modal-title'
                  className='text-2xl sm:text-3xl font-bold leading-tight'
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className='p-6 sm:p-8 space-y-6'>
              {/* Metadata Row */}
              <div className='flex flex-wrap gap-4 text-sm text-[#443A35] border-b border-[#C5B49D]/30 pb-5'>
                <div className='flex items-center gap-2'>
                  <Briefcase size={16} className='text-[#C5B49D]' />
                  <span className='font-medium'>{project.role}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <Building2 size={16} className='text-[#C5B49D]' />
                  <span>{project.organization}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <Calendar size={16} className='text-[#C5B49D]' />
                  <span>{project.period}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className='text-lg font-bold mb-2 text-[#1A1A1A]'>
                  {t.projectDetail.modalOverview}
                </h3>
                <p className='text-[#443A35] leading-relaxed'>
                  {project.description}
                </p>
              </div>

              {/* Key Highlights */}
              {project.highlights.length > 0 && (
                <div>
                  <h3 className='text-lg font-bold mb-3 text-[#1A1A1A]'>
                    {t.projectDetail.highlights}
                  </h3>
                  <ul className='space-y-2.5'>
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className='flex items-start gap-3 text-[#443A35] leading-relaxed'
                      >
                        <CheckCircle2
                          size={18}
                          className='text-[#C5B49D] shrink-0 mt-1'
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Optional Gallery (e.g. Moto Toro) */}
              {project.gallery && project.gallery.length > 0 && (
                <div>
                  <h3 className='text-lg font-bold mb-3 text-[#1A1A1A]'>
                    {t.projectDetail.modalGallery}
                  </h3>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    {project.gallery.map((photo, idx) => (
                      <div
                        key={idx}
                        className='relative h-48 rounded-2xl overflow-hidden border border-[#C5B49D]/30 shadow-sm'
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className='object-cover'
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h3 className='text-lg font-bold mb-3 text-[#1A1A1A]'>
                  {t.projectDetail.modalTech}
                </h3>
                <div className='flex flex-wrap gap-2'>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className='px-4 py-1.5 rounded-full bg-[#eeeadd] text-sm font-medium text-[#443A35]'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
