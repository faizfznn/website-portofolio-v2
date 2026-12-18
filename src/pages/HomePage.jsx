import { useRef, useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import { goeyToast, GoeyToaster } from '@/components/ui/goey-toaster';

import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard.jsx';
import Seo from '../components/Seo.jsx';
import works from '../data/workProjects.js';
import { supabase } from '../lib/supabaseClient';
import signImg from '../assets/sign.webp';
import fotoFaiz from '../assets/formal.webp';
import foto1 from '../assets/foto1.webp';
import foto2 from '../assets/foto2.webp';
import foto4 from '../assets/fotoDengod.webp';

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

  return (
    <span className="font-mono text-xs text-zinc-500 tabular-nums pl-6">
      {time} WIB
    </span>
  );
}

const photoVariants = [
  {
    initial: { x: -120, y: -40, rotate: -18, opacity: 0 },
    animate: { x: 0, y: 0, rotate: 4, opacity: 1 },
  },
  {
    initial: { x: 120, y: -60, rotate: 18, opacity: 0 },
    animate: { x: 0, y: 0, rotate: -4, opacity: 1 },
  },
  {
    initial: { x: -90, y: 50, rotate: -14, opacity: 0 },
    animate: { x: 0, y: 0, rotate: 3, opacity: 1 },
  },
  {
    initial: { x: 90, y: 60, rotate: 14, opacity: 0 },
    animate: { x: 0, y: 0, rotate: 0, opacity: 1 },
  },
];

const CORE_SKILLS = [
  {
    name: 'JavaScript',
    icon: <SiJavascript className="text-yellow-500" aria-hidden="true" />,
  },
  {
    name: 'Figma',
    icon: <SiFigma className="text-pink-500" aria-hidden="true" />,
  },
  {
    name: 'Kotlin',
    icon: <SiKotlin className="text-blue-500" aria-hidden="true" />,
  },
  {
    name: 'React',
    icon: <SiReact className="text-cyan-500" aria-hidden="true" />,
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
          const mapped = data.map((item) => ({
            id: item.id,
            appName: item.app_name,
            year: item.year,
            title: item.title,
            primaryColor: item.primary_color,
            tags: item.tags || [],
            description: item.description,
            image: item.image_url,
            logo: item.logo_url,
            section: item.section,
          }));
          setDisplayedProjects(mapped);
        }
      } catch (err) {
        console.warn(
          'Could not load dynamic works from Supabase, using local works static array.',
          err
        );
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

      <Hero onGetInTouchClick={handleScrollToContact} />

      {/* Tech Stack Strip */}
      <div className="mt-16 md:mt-20 mb-20 md:mb-24">
        <TechStack items={techStack} variant="carousel" title="Tech Stack" />
      </div>

      {/* Selected Work Section */}
      <Reveal>
        <section className="mb-28 md:mb-36">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-8 border-b border-zinc-200/80 gap-4">
            <div className="flex items-baseline gap-3">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950">
                Selected Work
              </h2>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                {String(displayedProjects.length).padStart(2, '0')} Projects
              </span>
            </div>

            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-[#0066FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded-md"
            >
              <span>View All Portfolio</span>
              <LuArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid gap-8 md:gap-10 grid-cols-1 md:grid-cols-2">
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

      {/* About & Collaboration Section */}
      <Reveal delay={0.1}>
        <section className="mb-16 pt-12 border-t border-zinc-200/80">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950">
              Hello, I&apos;m Faiz
            </h2>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-stretch">
            {/* Left Side: Draggable Polaroid Collage + Bio + Meta */}
            <div className="xl:col-span-6 flex flex-col justify-between gap-6">
              <motion.div
                className="relative flex flex-col items-center sm:items-start gap-2.5 w-full pt-2 pb-1"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex w-fit items-center -space-x-7 sm:-space-x-9">
                  {[foto1, foto4, foto2, fotoFaiz].map((foto, index) => (
                    <motion.div
                      key={index}
                      drag
                      dragConstraints={{
                        left: -48,
                        right: 48,
                        top: -48,
                        bottom: 48,
                      }}
                      dragElastic={0.1}
                      initial={photoVariants[index].initial}
                      whileInView={photoVariants[index].animate}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.65,
                        delay: index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{
                        scale: 1.08,
                        rotate: 0,
                        zIndex: 50,
                        transition: { duration: 0.25 },
                      }}
                      className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-cover bg-center rounded-2xl border-[3px] border-white shadow-md cursor-grab active:cursor-grabbing shrink-0 transform-gpu will-change-transform"
                      style={{ backgroundImage: `url(${foto})` }}
                    />
                  ))}
                </div>
                <span className="font3 text-xs text-zinc-400 select-none">
                  drag the photos around
                </span>
              </motion.div>

              <div className="p-6 rounded-2xl bg-white border border-zinc-200/80">
                <p className="text-zinc-800 text-base leading-relaxed">
                  <span className="font-semibold text-zinc-950">
                    I am Muhammad Faiz Fauzan, a UI/UX Designer &amp; Frontend
                    Developer based in Indonesia.
                  </span>{' '}
                  I design to uncomplicate things and create joy in experiences
                  that etch in one&apos;s memory. Most importantly, I design to
                  make things more human, in a way that empowers.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex flex-col justify-center px-4 py-3 rounded-2xl bg-white border border-zinc-200/80 shrink-0">
                  <div className="flex items-center gap-2">
                    <FiMapPin
                      className="w-4 h-4 text-zinc-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-zinc-950 font-medium text-sm">
                      Malang, Indonesia
                    </span>
                  </div>
                  <LocalClock />
                </div>

                <div className="flex flex-wrap gap-2">
                  {CORE_SKILLS.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium rounded-xl border border-zinc-200/80 bg-white text-zinc-800"
                    >
                      {skill.icon}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Matte Collaboration Card */}
            <div className="xl:col-span-6 flex" ref={contactRef}>
              <div className="relative w-full rounded-3xl p-7 sm:p-9 bg-[#0A0A0B] text-white flex flex-col justify-between min-h-[340px] border border-zinc-800">
                <div className="space-y-3 text-left">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    Let&apos;s Collaborate
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
                    Have a product, interface, or frontend build in mind? Send an
                    email and I will respond within 1 business day.
                  </p>
                </div>

                <div className="w-full my-8">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 rounded-2xl p-2 border border-zinc-800 bg-zinc-900/70">
                    <span className="px-3.5 py-2.5 text-zinc-100 text-sm sm:text-base font-mono truncate text-center sm:text-left">
                      faiz150605@gmail.com
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex justify-center items-center gap-2 rounded-xl bg-white text-zinc-950 font-medium hover:bg-zinc-200 active:scale-[0.98] transition-all h-11 px-5 text-sm cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {copiedEmail ? (
                        <>
                          <FiCheck
                            className="w-4 h-4 text-emerald-600"
                            aria-hidden="true"
                          />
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
                  <p className="font3 text-xs sm:text-sm text-zinc-400">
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
          </div>
        </section>
      </Reveal>
    </div>
  );
}

export default HomePage;
