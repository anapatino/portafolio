"use client";
import React, { useState } from "react";
import { Send, ArrowUpRight, Linkedin } from "lucide-react";
import AlertCard, { AlertType } from "./common/AlertCard";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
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
  return (
    <footer className='bg-black text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8 rounded-t-4xl'>
      <div className='max-w-7xl mx-auto'>
        {/* --- Sección Superior: CTA --- */}
        <div className='flex flex-col md:flex-row justify-between items-center mb-16 gap-8'>
          <h2 className='text-4xl md:text-6xl font-bold tracking-tight text-center md:text-left'>
            Lets Connect there
          </h2>
          <a
            href='#contact'
            className='cursor-pointer group flex items-center gap-2 bg-[#C5B49D] text-[#1A1A1A] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#b3a491] transition-all active:scale-95'
          >
            Hire me
            <ArrowUpRight className='group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform' />
          </a>
        </div>

        {/* Separador */}
        <div className='w-full h-px bg-gray-700/50 mb-12' />

        {/* --- Sección Media: Links e Info --- */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-12 mb-16'>
          {/* Logo y Bio */}
          <div className='md:col-span-5 space-y-6'>
            <Link href='/'>
              <Image
                src='/logo-circle-anape.svg'
                alt='ANAPE Logo'
                width={40}
                height={40}
                className='mb-4'
              />
            </Link>
            <p className=' text-lg leading-relaxed max-w-md'>
              My value proposition is based on autonomy and efficiency in
              transforming complex requirements into functional applications.{" "}
            </p>
            {/* Redes Sociales */}
            <div className='flex gap-4'>
              {[Linkedin].map((Icon, index) => (
                <a
                  target='_blank'
                  rel='noopener noreferrer'
                  key={index}
                  href='https://www.linkedin.com/in/ana-sofia-pati%C3%B1o-19a0a8237/'
                  className='p-2 hover:text-[#C5B49D] transition-colors'
                >
                  <Icon
                    size={24}
                    fill='currentColor'
                    strokeWidth={0}
                    className='sm:w-6 sm:h-6'
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Navegación */}
          <div className='md:col-span-2 space-y-4'>
            <h4 className='text-xl font-semibold text-[#C5B49D]'>Navigation</h4>
            <ul className='space-y-3 text-gray-300'>
              {["", "About Us", "Service", "Project"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className='hover:text-white transition-colors'
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className='md:col-span-2 space-y-4'>
            <h4 className='text-xl font-semibold text-[#C5B49D]'>Contact</h4>
            <ul className='space-y-3 text-gray-300'>
              <li className='hover:text-white cursor-pointer break-all'>
                anapatinoaliendra@gmail.com
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className='md:col-span-3 space-y-4'>
            <h4 className='text-xl font-semibold'>
              Get the latest information
            </h4>
            <form onSubmit={handleSubmit} className='relative mt-4'>
              <input
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='Email Address'
                className='w-full bg-white text-black px-4 py-3 rounded-lg outline-none pr-12'
              />
              <button
                type='submit'
                className='absolute right-1 top-1 bottom-1 bg-[#C5B49D] text-[#1A1A1A] p-2 rounded-md hover:bg-[#b3a491] transition-colors'
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Separador final */}
        <div className='w-full h-px bg-gray-700/50 mb-8' />

        {/* --- Sección Inferior: Copyright --- */}
        <div className='flex flex-col md:flex-row justify-center items-center gap-4  text-sm'>
          <p>
            Made with{" "}
            <span
              className='inline-block align-middle text-red-400'
              style={{ verticalAlign: "middle" }}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='inline w-4 h-4 mx-1'
                fill='currentColor'
                viewBox='0 0 20 20'
              >
                <path d='M3.172 5.172a4.001 4.001 0 015.656 0L10 6.343l1.172-1.171a4.001 4.001 0 115.656 5.656l-1.172 1.171L10 17.657l-5.656-5.657-1.172-1.171a4.001 4.001 0 010-5.657z' />
              </svg>
            </span>
            by anape.
          </p>
        </div>
      </div>

      {/* Alert Card */}
      <AlertCard
        type={alert.type}
        title={alert.title}
        message={alert.message}
        isVisible={alert.isVisible}
        onClose={() => setAlert((prev) => ({ ...prev, isVisible: false }))}
      />
    </footer>
  );
};

export default Footer;
