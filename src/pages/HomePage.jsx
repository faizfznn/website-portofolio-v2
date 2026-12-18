import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import { goeyToast, GoeyToaster } from '@/components/ui/goey-toaster';

import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard.jsx';
import Seo from '../components/Seo.jsx';
import works from '../data/workProjects.js';
import { supabase } from '../lib/supabaseClient';
import pinImg from '../assets/pin.webp';
import clipImg from '../assets/clip.webp';
import powerImg from '../assets/power.webp';
import signImg from '../assets/sign.webp';
import fotoFaiz from '../assets/formal.webp';
import foto1 from '../assets/foto1.webp';
import foto2 from '../assets/foto2.webp';
import foto4 from '../assets/fotoDengod.webp';
import { Skiper40 } from '@/components/skiper40';

import '../index.css';

import { SiJavascript, SiFigma, SiKotlin, SiReact } from 'react-icons/si';
import { FiCopy, FiCheck, FiMapPin } from 'react-icons/fi';
import Reveal from '../components/Reveal';
import TechStack from '../components/TechStack';
import techStack from '../data/techStack';
const timeOptions = {
  timeZone: 'Asia/Jakarta',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
};

// Isolated clock component so only the text updates every second instead of re-rendering the whole HomePage
function LocalClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-GB', timeOptions)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-GB', timeOptions));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <span className="text-sm ml-9 tabular-nums">{time}</span>;
}

// Scattered Polaroid Photos Animation
const photoVariants = [
  {
    initial: { x: -200, y: -100, rotate: -45, opacity: 0 },
    animate: { x: 0, y: 0, rotate: 4, opacity: 1 },
  },
  {
    initial: { x: 200, y: -150, rotate: 45, opacity: 0 },
    animate: { x: 0, y: 0, rotate: -4, opacity: 1 },
  },
  {
    initial: { x: -150, y: 100, rotate: -30, opacity: 0 },
    animate: { x: 0, y: 0, rotate: 3, opacity: 1 },
  },
  {
    initial: { x: 150, y: 150, rotate: 30, opacity: 0 },
    animate: { x: 0, y: 0, rotate: 0, opacity: 1 },
  },
];

function HomePage() {
  const [displayedProjects, setDisplayedProjects] = useState(works);

  useEffect(() => {
    async function loadDynamicWorks() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('is_work', true)
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data && data.length > 0) {
          const mapped = data.map(item => ({
            id: item.id,
            appName: item.app_name,
            year: item.year,
            title: item.title,
            primaryColor: item.primary_color,
            tags: item.tags || [],
            description: item.description,
            image: item.image_url,
            logo: item.logo_url,
            section: item.section
          }));
          setDisplayedProjects(mapped);
        }
      } catch (err) {
        console.warn('Could not load dynamic works from Supabase, using local works static array.', err);
      }
    }
    loadDynamicWorks();
  }, []);

  const contactRef = useRef(null);
  const handleScrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('faiz150605@gmail.com');
    setCopiedEmail(true);
    goeyToast.success('Email copied successfully!');
    setTimeout(() => {
      setCopiedEmail(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mt-[92px]">
      <Seo
        title="Muhammad Faiz Fauzan — Frontend Developer & UI/UX Designer"
        description="Official portfolio of Muhammad Faiz Fauzan (Faiz Fauzan), Computer Science student at Universitas Brawijaya specializing in Frontend Development (React, Next.js, TypeScript) and UI/UX Design."
        path="/"
      />
      <GoeyToaster position="bottom-center" />

      <Reveal>
        <Hero onGetInTouchClick={handleScrollToContact} />
      </Reveal>

      {/* Tech Stack Carousel */}
      <div className="mt-20 md:mt-20 mb-24">
        <TechStack items={techStack} variant="carousel" title="Tech Stack" />
      </div>

      {/* Selected Work Section */}
      <Reveal>
        <section className="mt-24 md:mt-40 mb-40">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950">
                Selected Work
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded-md"
            >
              <span>View all portfolio</span>
              <LuArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2">
            {displayedProjects.map((project, index) => {
              const isFirst = index === 0;
              const isLast = index === displayedProjects.length - 1;
              const isFullWidth = isFirst || isLast;

              const colSpanClass = isFullWidth ? 'md:col-span-2' : '';

              return (
                <div key={project.id} className={colSpanClass}>
                  <ProjectCard project={project} isFullWidth={isFullWidth} />
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* Bottom Tech Stack Section */}
      {/* 
      <div className="mb-24 md:mb-32">
        <TechStack items={techStack} variant="panel" title="Tech Stack" />
      </div> 
      */}

      {/* Hello, I'm Faiz */}
      <div>
        <Reveal delay={0.15}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-black">
            Hello, I&apos;m Faiz
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <section className="mb-12 flex flex-col xl:flex-row items-start gap-8 xl:gap-12">
            {/* === Left Side === */}
            <div className="w-full xl:w-1/2 flex flex-col">
              {/* Kolase Gambar dengan Animasi & Drag */}
              <motion.div
                className="relative flex mb-8 w-full justify-center md:justify-start pt-6"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex w-fit items-center -space-x-8 sm:-space-x-10">
                  {[foto1, foto4, foto2, fotoFaiz].map((foto, index) => (
                    <motion.div
                      key={index}
                      drag
                      dragConstraints={{
                        left: -50,
                        right: 50,
                        top: -50,
                        bottom: 50,
                      }}
                      dragElastic={0.1}
                      initial={photoVariants[index].initial}
                      whileInView={photoVariants[index].animate}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{
                        scale: 1.1,
                        rotate: 0,
                        zIndex: 50,
                        transition: { duration: 0.3 },
                      }}
                      className="
            w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40
            bg-cover bg-center rounded-3xl 
            border-4 border-white 
            shadow-xl cursor-grab active:cursor-grabbing
            shrink-0 transform-gpu will-change-transform
          "
                      style={{
                        backgroundImage: `url(${foto})`,
                      }}
                    />
                  ))}
                </div>
                <img
                  src={powerImg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute -top-6 right-1 w-10 h-10 sm:w-12 sm:h-12 md:-top-8 md:right-40 md:w-14 md:h-14 xl:-top-17 xl:-right-15 xl:w-[99px] xl:h-[95px] rotate-10 animate-slide-slow transform-gpu pointer-events-none"
                  width="99"
                  height="95"
                />
              </motion.div>

              {/* Deskripsi */}
              <div className="relative inline-flex justify-center p-6 items-center gap-6 rounded-2xl bg-white border border-zinc-200/80 mb-6">
                <img
                  src={pinImg}
                  alt=""
                  className="object-contain
            absolute w-10 h-10 md:w-20 md:h-20 
            -top-32 left-2 
            md:-top-52 md:-left-7
          "
                  width="80"
                  height="80"
                />
                <p className="text-black text-base md:text-lg leading-relaxed">
                  <span className="font-bold text-lg md:text-xl">
                    I am Muhammad Faiz Fauzan, a UI/UX Designer &amp; Frontend
                    Developer based in Indonesia.
                  </span>{' '}
                  I design to uncomplicate things and create joy in experiences
                  that etch in one&apos;s memory. Most importantly, I design to
                  make things more human, in a way that empowers.
                </p>
                <img
                  src={clipImg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="object-contain
    absolute w-8 h-8 md:w-25 md:h-25
    -bottom-2 -right-1
    md:-bottom-9 md:-right-8
  "
                  width="100"
                  height="100"
                />
              </div>

              <div
                className="
          flex w-full md:w-[528px] items-stretch md:items-start gap-4 justify-start 
          flex-col sm:flex-row
        "
              >
                {/* Lokasi & Waktu */}
                <div className="flex flex-col justify-center p-4 rounded-2xl bg-white border border-zinc-200/80 w-full sm:w-auto">
                  <div className="flex flex-col items-start space-y-1">
                    <div className="flex items-center gap-2">
                      <FiMapPin className="w-4 h-4 text-zinc-600 shrink-0" aria-hidden="true" />
                      <span className="text-zinc-950 font-medium text-sm">
                        Malang, Indonesia
                      </span>
                    </div>
                    <LocalClock />
                  </div>
                </div>

                {/* Skill Tags */}
                <div
                  className="
            flex flex-wrap gap-2 w-full 
            sm:max-w-[300px]
          "
                >
                  {[
                    {
                      name: 'JavaScript',
                      icon: <SiJavascript className="text-yellow-500" />,
                    },
                    {
                      name: 'Figma',
                      icon: <SiFigma className="text-pink-500" />,
                    },
                    {
                      name: 'Kotlin',
                      icon: <SiKotlin className="text-blue-500" />,
                    },
                    {
                      name: 'React',
                      icon: <SiReact className="text-cyan-500" />,
                    },
                  ].map((skill) => (
                    <span
                      key={skill.name}
                      className="flex items-center gap-2 px-3 py-2 text-sm rounded-xl border border-zinc-200/80 bg-white text-zinc-900"
                    >
                      {skill.icon}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* === Right Side: Collaboration Card === */}
            <div className="w-full xl:w-1/2 mt-8 xl:mt-0" ref={contactRef}>
              <div className="relative w-full max-w-[760px] xl:max-w-none mx-auto rounded-3xl p-7 sm:p-10 bg-[#0A0A0B] text-white flex flex-col justify-between min-h-[360px] md:min-h-[400px] border border-zinc-800">
                <div className="space-y-3 text-left">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
                    Let&apos;s Collaborate
                  </h3>
                  <p className="text-sm md:text-base text-zinc-400 max-w-md leading-relaxed">
                    Have a product, interface, or frontend build in mind? Send an email and I will respond within 1 business day.
                  </p>
                </div>

                <div className="w-full my-8">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 rounded-2xl p-2 border border-zinc-800 bg-zinc-900/70">
                    <span className="px-3.5 py-2.5 text-zinc-100 text-sm md:text-base font-mono truncate text-center sm:text-left">
                      faiz150605@gmail.com
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex justify-center items-center gap-2 rounded-xl bg-white text-zinc-950 font-medium hover:bg-zinc-200 active:scale-[0.98] transition-all h-11 px-5 text-sm cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {copiedEmail ? (
                        <>
                          <FiCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="relative flex items-center justify-between pt-4 border-t border-zinc-800/80">
                  <p className="font3 text-xs md:text-sm text-zinc-400">
                    or reach out on social media
                  </p>
                  <img
                    src={signImg}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="object-contain w-8 h-8 md:w-9 md:h-9 opacity-80"
                    width="36"
                    height="36"
                  />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}

export default HomePage;
