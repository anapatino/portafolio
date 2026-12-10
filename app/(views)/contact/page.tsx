"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Star, Award, ShieldCheck } from "lucide-react";
import AlertCard, { AlertType } from "@/app/components/common/AlertCard";
import { useLanguage } from "@/app/context/LanguageContext";
import { getTranslations } from "@/app/data/translations";

export default function Contact() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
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
    setTimeout(() => {
      setAlert((prev) => ({ ...prev, isVisible: false }));
    }, 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      showAlert(
        "warning",
        t.alerts.missingTitle,
        t.alerts.missingMsg
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showAlert(
        "error",
        t.alerts.invalidTitle,
        t.alerts.invalidMsg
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
          t.alerts.sentTitle,
          t.alerts.sentMsg
        );
        setEmail("");
      } else {
        showAlert(
          "error",
          t.alerts.failedTitle,
          t.alerts.failedMsg
        );
      }
    } catch (err) {
      showAlert(
        "error",
        t.alerts.errorTitle,
        t.alerts.errorMsg
      );
    }
  };

  return (
    <main className='min-h-screen pt-20 pb-20'>
      {/* Hero Section */}
      <section className='py-20 px-6 md:px-12'>
        <div className='max-w-4xl mx-auto text-center'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-4'>
              {t.contactPage.titleLine1} <br />
              {t.contactPage.titleBefore}{" "}
              <span style={{ color: "#C5B49D" }}>{t.contactPage.titleHighlight}</span>
            </h1>
            <p className='text-lg mb-12 text-gray-600 leading-relaxed'>
              {t.contactPage.subtitle}
            </p>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className='max-w-2xl mx-auto'>
              <div className='flex items-center bg-white border border-[#E5E0D8] rounded-full p-2 pl-4 shadow-sm'>
                <div className='bg-[#FDEEDC] p-2 rounded-full hidden sm:block'>
                  <Mail className='w-5 h-5 text-[#C5B49D]' />
                </div>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contactPage.emailPlaceholder}
                  className='flex-1 px-4 bg-transparent outline-none text-gray-700 placeholder-gray-400'
                />
                <button
                  type='submit'
                  className='cursor-pointer bg-[#C5B49D] text-white px-8 py-3 rounded-full font-medium hover:bg-[#b3a491] transition-colors'
                >
                  {t.contactPage.send}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Stats */}
          <motion.div
            className='flex flex-wrap justify-center items-center gap-6 md:gap-12 mt-12'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <motion.div
              className='flex items-center gap-2'
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <Star className='w-4 h-4 fill-current text-black' />
              <span
                className='text-black font-medium'
                style={{ fontFamily: "poppins" }}
              >
                {t.contactPage.ratingBadge}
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
              <span
                className='text-black font-medium'
                style={{ fontFamily: "poppins" }}
              >
                {t.contactPage.standardBadge}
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
              <span
                className='text-black font-medium'
                style={{ fontFamily: "poppins" }}
              >
                {t.contactPage.platformBadge}
              </span>
            </motion.div>
          </motion.div>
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
