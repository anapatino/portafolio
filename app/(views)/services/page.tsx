"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { getPortfolioData } from "@/app/data/portfolioData";
import { useLanguage } from "@/app/context/LanguageContext";
import { getTranslations } from "@/app/data/translations";

export default function Service() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const { services } = getPortfolioData(lang);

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
              {t.servicesPage.titleFirst}{" "}
              <span style={{ color: "#C5B49D" }}>{t.servicesPage.titleSecond}</span>
            </h1>
            <p className='text-lg max-w-2xl mx-auto leading-relaxed'>
              {t.servicesPage.subtitle}
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8'>
            {services.map((service, index) => (
              <motion.div
                key={index}
                className='group'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className='relative rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300'>
                  {/* Image */}
                  <div
                    className={`relative h-64 ${service.color} flex items-center justify-center overflow-hidden`}
                  >
                    <div className='relative w-full h-full'>
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className='object-cover group-hover:scale-105 transition-transform duration-500'
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className='p-8'>
                    <h3 className='text-3xl font-bold text-black mb-4'>
                      {service.title}
                    </h3>
                    <p className=' leading-relaxed'>{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 px-6 md:px-12 bg-[#F8F4F1]'>
        <div className='max-w-4xl mx-auto text-center'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className='text-4xl md:text-5xl font-bold mb-6'>
              {t.servicesPage.ctaTitleFirst}{" "}
              <span style={{ color: "#C5B49D" }}>{t.servicesPage.ctaTitleSecond}</span>
            </h2>
            <p className='text-lg mb-8 text-gray-600'>
              {t.servicesPage.ctaSubtitle}
            </p>
            <Link
              href='/contact'
              className='inline-block cursor-pointer border-2 border-black text-black px-12 py-4 rounded-3xl text-xl font-bold hover:bg-[#1A1A1A] hover:text-white transition-all duration-300'
            >
              {t.servicesPage.ctaButton}
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
