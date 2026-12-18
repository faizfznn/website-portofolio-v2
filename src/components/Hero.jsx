import { Link } from 'react-router-dom';
import { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import fotoFaiz from '../assets/formal.webp';
import indoFlag from '../assets/bendera.png';
import Logo from '../assets/Logo.png';

const Hero = ({ onGetInTouchClick }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section className="flex flex-col-reverse lg:flex-row w-full px-0 sm:px-2 lg:px-4 justify-between items-center gap-12 lg:gap-16 xl:gap-20 pt-2 sm:pt-6">
      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-start gap-6 lg:gap-8 text-left w-full lg:max-w-[620px]"
      >
        <div className="space-y-4 w-full">
          <h1
            className="text-[clamp(2.25rem,5.2vw,3.85rem)] font-semibold text-zinc-950 leading-[1.12] tracking-[-0.025em]"
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            Crafting digital experiences, from pixel to code.
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-[540px]">
            Muhammad Faiz Fauzan — UI/UX Designer &amp; Frontend Developer
            building clear, tactile interfaces for web and mobile.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-1">
          <button
            type="button"
            onClick={onGetInTouchClick}
            className="inline-flex h-12 px-7 justify-center items-center rounded-full bg-[#0A0A0B] text-white text-sm sm:text-[15px] font-medium border border-[#0A0A0B] hover:bg-zinc-800 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
          >
            Get In Touch
          </button>

          <Link
            to="/portfolio"
            className="inline-flex h-12 px-7 justify-center items-center rounded-full border border-zinc-300 bg-white text-zinc-950 text-sm sm:text-[15px] font-medium hover:border-zinc-950 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
          >
            See Portfolio
          </Link>
        </div>
      </motion.div>

      {/* Right Column: Interactive 3D Flip Profile Card */}
      <div className="flex flex-col items-center gap-3 shrink-0">
        <div
          className="relative w-[220px] sm:w-[238px] h-[332px] sm:h-[354px] transform rotate-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:scale-[1.02] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-4 rounded-[36px]"
          style={{ perspective: 1000 }}
          onClick={() => setIsFlipped((prev) => !prev)}
          role="button"
          tabIndex={0}
          aria-label="Flip Profile Card For Contact Details"
          aria-pressed={isFlipped}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFlipped((prev) => !prev);
            }
          }}
        >
          <motion.div
            className="relative w-full h-full"
            initial={false}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front Face */}
            <div
              className="absolute inset-0 w-full h-full p-3.5 flex flex-col items-center justify-between border border-zinc-200/90 bg-white rounded-[36px] shadow-[0_8px_24px_-12px_rgba(10,10,11,0.12)]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <img
                src={fotoFaiz}
                alt="Muhammad Faiz Fauzan — UI/UX Designer & Frontend Developer"
                width="210"
                height="210"
                loading="eager"
                fetchPriority="high"
                className="w-full aspect-square rounded-[24px] object-cover border border-zinc-100"
              />

              <div className="flex flex-col items-center gap-2 w-full pt-2">
                <div className="inline-flex px-3 py-2 gap-2 justify-center items-center bg-[#FAFAFA] border border-zinc-200/70 rounded-full w-full">
                  <span
                    className="w-2 h-2 rounded-full bg-emerald-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-[13px] text-emerald-800 font-medium whitespace-nowrap">
                    Available For Opportunity
                  </span>
                </div>

                <div className="inline-flex px-3 py-2 gap-2 justify-center items-center bg-[#FAFAFA] border border-zinc-200/70 rounded-full w-full">
                  <img
                    src={indoFlag}
                    alt="Indonesian Flag"
                    className="w-4 h-4 rounded-xs object-cover shrink-0"
                    width="16"
                    height="16"
                  />
                  <span className="text-xs sm:text-[13px] text-zinc-800 font-medium whitespace-nowrap">
                    Malang, Indonesia
                  </span>
                </div>
              </div>
            </div>

            {/* Back Face */}
            <div
              className="absolute inset-0 w-full h-full p-6 flex flex-col items-center justify-between border border-zinc-200/90 bg-white rounded-[36px] shadow-[0_8px_24px_-12px_rgba(10,10,11,0.12)]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div className="flex-1 flex flex-col items-center justify-center pt-2">
                <img
                  src={Logo}
                  alt="Faiz Fauzan Logo"
                  className="w-16 sm:w-18 h-auto object-contain"
                />
              </div>

              <div className="w-full flex flex-col items-center text-center gap-4 pb-2 border-t border-zinc-100 pt-4">
                <div className="flex flex-col items-center">
                  <span className="text-xs text-zinc-500">Instagram</span>
                  <a
                    href="https://www.instagram.com/faizfznn"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-sm font-semibold text-zinc-950 hover:text-[#0066FF] transition-colors mt-0.5"
                  >
                    @faizfznn
                  </a>
                </div>

                <div className="flex flex-col items-center">
                  <span className="text-xs text-zinc-500">LinkedIn</span>
                  <a
                    href="https://www.linkedin.com/in/mfaizfauzan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-sm font-semibold text-zinc-950 hover:text-[#0066FF] transition-colors mt-0.5"
                  >
                    mfaizfauzan
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <span className="font3 text-xs text-zinc-400 select-none">
          click card to flip
        </span>
      </div>
    </section>
  );
};

export default Hero;
