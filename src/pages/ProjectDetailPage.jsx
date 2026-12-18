import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import {
  FiCopy,
  FiCheck,
  FiArrowUp,
  FiArrowUpRight,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
} from 'react-icons/fi';
import { HiChevronLeft } from 'react-icons/hi';
import portfolioProjects from '../data/portfolioProjects.js';
import projectDetails from '../data/projectDetails.js';
import Reveal from '../components/Reveal';
import { SITE_URL, useSeo } from '../components/Seo.jsx';
import Sidebar from '../components/Sidebar';
import NotFoundPage from './NotFoundPage.jsx';
import { supabase } from '../lib/supabaseClient';

import {
  SiFigma,
  SiMiro,
  SiNotion,
  SiGoogleforms,
  SiClickup,
  SiInkscape,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiGo,
  SiPhp,
  SiLaravel,
  SiMaze,
  SiHtml5,
  SiCss3,
  SiJavascript,
} from 'react-icons/si';

const toolIcons = {
  Figma: <SiFigma className="text-[#F24E1E]" aria-hidden="true" />,
  Miro: <SiMiro className="text-[#050038]" aria-hidden="true" />,
  Notion: <SiNotion className="text-zinc-900" aria-hidden="true" />,
  'Google Forms': <SiGoogleforms className="text-[#673AB7]" aria-hidden="true" />,
  Maze: <SiMaze className="text-[#101828]" aria-hidden="true" />,
  ClickUp: <SiClickup className="text-[#7B68EE]" aria-hidden="true" />,
  Inkscape: <SiInkscape className="text-zinc-900" aria-hidden="true" />,
  'React.js': <SiReact className="text-[#0EA5E9]" aria-hidden="true" />,
  Tailwind: <SiTailwindcss className="text-[#06B6D4]" aria-hidden="true" />,
  TypeScript: <SiTypescript className="text-[#3178C6]" aria-hidden="true" />,
  HTML: <SiHtml5 className="text-[#E34F26]" aria-hidden="true" />,
  CSS: <SiCss3 className="text-[#1572B6]" aria-hidden="true" />,
  JavaScript: <SiJavascript className="text-[#CA8A04]" aria-hidden="true" />,
  Golang: <SiGo className="text-[#00ADD8]" aria-hidden="true" />,
  PHP: <SiPhp className="text-[#777BB4]" aria-hidden="true" />,
  Laravel: <SiLaravel className="text-[#FF2D20]" aria-hidden="true" />,
};

function isLightHex(hex) {
  if (!hex || typeof hex !== 'string') return false;
  const cleaned = hex.replace('#', '').trim();
  const normalized =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  if (normalized.length !== 6) return false;
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.64;
}

const ScrollToTopProgress = () => {
  const [isVisible, setIsVisible] = useState(false);
  const circleRef = useRef(null);
  const isVisibleRef = useRef(false);

  const size = 46;
  const strokeWidth = 2.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const updateProgress = useCallback(
    (progressPercent, currentScroll) => {
      const p = Math.min(Math.max(progressPercent, 0), 100);
      const offset = circumference - (p / 100) * circumference;
      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = `${offset}px`;
      }

      const shouldShow = currentScroll > 160;
      if (shouldShow !== isVisibleRef.current) {
        isVisibleRef.current = shouldShow;
        setIsVisible(shouldShow);
      }
    },
    [circumference]
  );

  const lenis = useLenis((instance) => {
    if (instance) {
      updateProgress((instance.progress || 0) * 100, instance.scroll || 0);
    }
  });

  useEffect(() => {
    if (lenis) return;
    const handleNativeScroll = () => {
      const totalScroll = window.scrollY || document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0;
      updateProgress(progress, totalScroll);
    };

    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    handleNativeScroll();
    return () => window.removeEventListener('scroll', handleNativeScroll);
  }, [lenis, updateProgress]);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 flex items-center justify-center w-[46px] h-[46px] rounded-full shadow-md bg-white hover:scale-105 active:scale-95 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] group cursor-pointer"
          aria-label="Back To Top"
        >
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="absolute inset-0 -rotate-90 pointer-events-none"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#E4E4E7"
              strokeWidth={strokeWidth}
              fill="#FFFFFF"
            />
            <circle
              ref={circleRef}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#0A0A0B"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={circumference}
              strokeLinecap="round"
            />
          </svg>
          <FiArrowUp
            className="relative z-10 w-4 h-4 text-zinc-800 group-hover:text-zinc-950 transition-colors"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const ColorPalette = ({ colors }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [copiedHex, setCopiedHex] = useState('');
  const hasManyColors = colors.length > 3;
  const activeGrow = hasManyColors ? 1.45 : 2.1;

  const handleCopy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(''), 1500);
    } catch {
      // Clipboard write unavailable in non-secure context
    }
  };

  return (
    <div
      className="w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-white"
      onMouseLeave={() => setActiveIndex(null)}
    >
      {/* Mobile: Stacked Horizontal Strips (No Truncation) */}
      <div className="flex flex-col sm:hidden divide-y divide-black/5">
        {colors.map((color, index) => {
          const lightBg = isLightHex(color.hex);
          const wasCopied = copiedHex === color.hex;

          return (
            <button
              key={`mobile-${color.hex}-${index}`}
              type="button"
              onClick={() => handleCopy(color.hex)}
              aria-label={`Copy ${color.name} Hex ${color.hex}`}
              className="flex items-center justify-between px-4 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066FF]"
              style={{
                backgroundColor: color.hex,
                color: lightBg ? '#0A0A0B' : '#FFFFFF',
              }}
            >
              <span className="text-sm font-semibold tracking-tight">
                {color.name}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tabular-nums">
                {wasCopied ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <span>{color.hex}</span>
                    <FiCopy className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop / Tablet: Interactive Expandable Ribbon */}
      <div className="hidden sm:flex h-[300px] overflow-hidden">
        {colors.map((color, index) => {
          const isActive = activeIndex === index;
          const lightBg = isLightHex(color.hex);
          const wasCopied = copiedHex === color.hex;

          return (
            <button
              key={`${color.hex}-${index}`}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => handleCopy(color.hex)}
              aria-label={`Copy ${color.name} Hex ${color.hex}`}
              className={`group relative flex h-full min-w-[84px] flex-1 p-3 text-left transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066FF] cursor-pointer ${
                index > 0 ? 'border-l border-black/5' : ''
              }`}
              style={{
                backgroundColor: color.hex,
                color: lightBg ? '#0A0A0B' : '#FFFFFF',
                flexGrow: isActive ? activeGrow : 1,
              }}
            >
              <div className="relative z-10 flex h-full w-full flex-col justify-between">
                <h4 className="text-xs font-semibold leading-tight tracking-tight whitespace-nowrap">
                  {color.name}
                </h4>

                <p className="font-mono text-[11px] font-medium tabular-nums opacity-90">
                  {color.hex}
                </p>
              </div>

              {isActive && (
                <span className="absolute left-1/2 top-1/2 z-20 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 border border-zinc-200/80 shadow-sm whitespace-nowrap">
                  {wasCopied ? (
                    <FiCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {wasCopied ? 'Copied' : 'Copy'}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const ImageLightbox = ({ images, activeIndex, onClose, onNavigate }) => {
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        onNavigate((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, images.length, onClose, onNavigate]);

  const current = activeIndex !== null ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt || 'Image Preview'}
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-xs flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div
            className="w-full max-w-6xl flex items-center justify-between text-white mb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
              </span>
              <span className="text-sm font-medium text-zinc-200 truncate">
                {current.alt}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Image Preview"
              className="w-9 h-9 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FiX className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative w-full max-w-6xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + images.length) % images.length)
                }
                aria-label="Previous Image"
                className="hidden sm:inline-flex absolute left-0 -translate-x-12 w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900/90 text-white hover:bg-zinc-800 items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FiChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-xl border border-zinc-800 object-contain bg-zinc-900"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % images.length)}
                aria-label="Next Image"
                className="hidden sm:inline-flex absolute right-0 translate-x-12 w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900/90 text-white hover:bg-zinc-800 items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FiChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function ProjectDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const isFromHome = location.state?.from === 'home';
  const backPath = isFromHome ? '/' : '/portfolio';
  const backLabel = isFromHome ? 'Home' : 'Portfolio';

  const [projectState, setProjectState] = useState(null);
  const [detailState, setDetailState] = useState(null);
  const [allProjects, setAllProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lightboxState, setLightboxState] = useState({
    images: [],
    activeIndex: null,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    async function loadDynamicDetail() {
      setIsLoading(true);
      try {
        const { data: projData, error: projErr } = await supabase
          .from('projects')
          .select('*')
          .eq('id', id)
          .single();

        if (projErr) throw projErr;

        const { data: detData, error: detErr } = await supabase
          .from('project_details')
          .select('*')
          .eq('project_id', id)
          .single();

        if (detErr) throw detErr;

        if (projData) {
          setProjectState({
            id: projData.id,
            appName: projData.app_name,
            year: projData.year,
            title: projData.title,
            primaryColor: projData.primary_color,
            tags: projData.tags || [],
            description: projData.description,
            image: projData.image_url,
            logo: projData.logo_url,
            section: projData.section,
          });
        }

        if (detData) {
          setDetailState({
            overview: detData.overview,
            team: detData.team || [],
            role: detData.role_list || [],
            timeline: detData.timeline,
            tools: detData.tools,
            problems: detData.problems || [],
            solutions: detData.solutions || [],
            colors: detData.colors || [],
            typography: detData.typography || {
              fontFamily: 'Inter',
              description: '',
            },
            designSystemImages: detData.design_system_images || [],
            logoImages: detData.logo_images || [],
            bentoImages: detData.bento_images || [],
            figmaLink: detData.figma_link,
            websiteLink: detData.website_link,
            githubLink: detData.github_link,
          });
        }

        const { data: allProjData } = await supabase
          .from('projects')
          .select('id, app_name, section, primary_color, logo_url');

        if (allProjData) {
          const sorted = [...allProjData].sort((a, b) => {
            if (a.section === 'UI/UX' && b.section !== 'UI/UX') return -1;
            if (a.section !== 'UI/UX' && b.section === 'UI/UX') return 1;
            return 0;
          });
          setAllProjects(
            sorted.map((p) => ({
              id: p.id,
              appName: p.app_name,
              section: p.section,
              primaryColor: p.primary_color,
              logo: p.logo_url,
            }))
          );
        }
      } catch (err) {
        console.warn(
          'Could not load dynamic project details from Supabase. Falling back to local static data.',
          err
        );
        const staticProj = portfolioProjects.find((p) => p.id === id);
        const staticDetail = projectDetails[id];
        if (staticProj) {
          setProjectState(staticProj);
        }
        if (staticDetail) {
          setDetailState({
            ...staticDetail,
            role: staticDetail.role || [],
          });
        }
        setAllProjects(
          portfolioProjects.map((p) => ({
            id: p.id,
            appName: p.appName,
            section: p.section,
            primaryColor: p.primaryColor,
            logo: p.logo,
          }))
        );
      } finally {
        setIsLoading(false);
      }
    }
    loadDynamicDetail();
  }, [id]);

  const portfolioProject = projectState;
  const detail = detailState;

  const projectSeoTitle = portfolioProject
    ? `${portfolioProject.appName} Case Study — Muhammad Faiz Fauzan`
    : 'Project Case Study — Muhammad Faiz Fauzan';
  const projectSeoDescription =
    detail?.overview ||
    portfolioProject?.description ||
    'UI/UX design and frontend engineering case study by Muhammad Faiz Fauzan.';
  const projectJsonLd =
    portfolioProject && detail
      ? {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: portfolioProject.title || portfolioProject.appName,
          headline: portfolioProject.appName,
          description: projectSeoDescription,
          url: `${SITE_URL}/portfolio/${portfolioProject.id}`,
          image: portfolioProject.image,
          datePublished: portfolioProject.year,
          keywords: Array.isArray(portfolioProject.tags)
            ? portfolioProject.tags.join(', ')
            : undefined,
          author: {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            name: 'Muhammad Faiz Fauzan',
            url: `${SITE_URL}/`,
          },
        }
      : null;

  useSeo({
    title: projectSeoTitle,
    description: projectSeoDescription,
    path: id ? `/portfolio/${id}` : '/portfolio',
    image: portfolioProject?.image,
    type: 'article',
    robots:
      !isLoading && (!portfolioProject || !detail)
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large',
    jsonLd: projectJsonLd,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-zinc-200 border-t-zinc-950 rounded-full animate-spin" />
          <p className="text-sm text-zinc-500 font-medium">
            Loading Case Study...
          </p>
        </div>
      </div>
    );
  }

  if (!portfolioProject || !detail) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-8 text-zinc-600 mt-[92px]">
        <NotFoundPage />
      </div>
    );
  }

  const hasProblems = detail.problems && detail.problems.length > 0;
  const hasSolutions = detail.solutions && detail.solutions.length > 0;
  const showChallenge = hasProblems || hasSolutions;
  const isPairedChallenge =
    hasProblems &&
    hasSolutions &&
    detail.problems.length === detail.solutions.length;

  const isDummyColor = detail.colors?.[0]?.hex === '#2C3E50';
  const hasColors = detail.colors && detail.colors.length > 0 && !isDummyColor;
  const hasTypography = Boolean(detail.typography && detail.typography.fontFamily);
  const hasDesignImages =
    detail.designSystemImages && detail.designSystemImages.length > 0;
  const showDesignSystemContent = hasColors || hasTypography || hasDesignImages;

  const showLogoContent =
    (detail.logoImages && detail.logoImages.length > 0) ||
    Boolean(portfolioProject.logo);
  const showVisuals = showDesignSystemContent || showLogoContent;

  const showResult = detail.bentoImages && detail.bentoImages.length > 0;
  const showPrototype = Boolean(detail.figmaLink && detail.figmaLink !== '#');

  const sidebarItems = [
    { id: 'overview', label: 'Overview' },
    ...(showChallenge ? [{ id: 'challenge', label: 'Problem & Solution' }] : []),
    ...(showVisuals ? [{ id: 'visuals', label: 'Design System' }] : []),
    ...(showResult ? [{ id: 'design-result', label: 'Design Result' }] : []),
    ...(showPrototype ? [{ id: 'prototype', label: 'Prototype' }] : []),
  ];

  const getGridColsClass = (count) => {
    if (count === 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 sm:grid-cols-2';
    if (count === 3) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
  };

  const designSystemGridClass = getGridColsClass(
    detail.designSystemImages ? detail.designSystemImages.length : 0
  );

  const logoImagesToRender =
    detail.logoImages && detail.logoImages.length > 0
      ? detail.logoImages.map((item) => ({
          ...item,
          src: portfolioProject.logo || item.src,
        }))
      : portfolioProject.logo
        ? [{ src: portfolioProject.logo, label: 'Primary Brandmark' }]
        : [];

  const toolList = detail.tools
    ? detail.tools
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const resultLightboxImages = (detail.bentoImages || []).map((src, idx) => ({
    src,
    alt: `${portfolioProject.appName} Screen ${String(idx + 1).padStart(2, '0')}`,
  }));

  const componentLightboxImages = (detail.designSystemImages || []).map(
    (src, idx) => ({
      src,
      alt: `${portfolioProject.appName} Component ${String(idx + 1).padStart(2, '0')}`,
    })
  );

  const openLightbox = (images, index) => {
    setLightboxState({ images, activeIndex: index });
  };

  return (
    <div
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mt-[88px]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      {/* Left Sticky Editorial Sidebar (Desktop) */}
      <aside className="hidden lg:flex lg:flex-col lg:col-span-3 lg:sticky lg:top-28 self-start gap-8">
        <Link
          to={backPath}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-950 transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded-md"
        >
          <HiChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back To {backLabel}</span>
        </Link>

        <div className="space-y-3">
          <p className="text-xs font-medium text-zinc-400">On This Page</p>
          <Sidebar items={sidebarItems} />
        </div>
      </aside>

      {/* Main Case Study Column */}
      <section className="lg:col-span-9 space-y-16 md:space-y-20">
        {/* Top Mobile Back Bar + Hero */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 lg:border-b-0 lg:pb-0">
            <Link
              to={backPath}
              className="lg:hidden inline-flex items-center gap-1 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              <HiChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back To {backLabel}</span>
            </Link>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 ml-auto lg:ml-0">
              <span>{portfolioProject.section || 'Case Study'}</span>
              <span className="text-zinc-300" aria-hidden="true">
                /
              </span>
              <span className="font-mono tabular-nums">
                {portfolioProject.year}
              </span>
            </div>
          </div>

          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-zinc-950 leading-[1.1]">
                {portfolioProject.appName}
              </h1>
              {portfolioProject.title &&
                portfolioProject.title !== portfolioProject.appName && (
                  <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
                    {portfolioProject.title}
                  </p>
                )}
            </div>

            {(detail.websiteLink || detail.githubLink) && (
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {detail.websiteLink && (
                  <a
                    href={detail.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 px-5 rounded-full bg-[#0A0A0B] text-white text-sm font-medium items-center gap-1.5 hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
                  >
                    <span>Visit Website</span>
                    <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {detail.githubLink && (
                  <a
                    href={detail.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 px-5 rounded-full border border-zinc-300 bg-white text-zinc-950 text-sm font-medium items-center gap-1.5 hover:border-zinc-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
                  >
                    <span>Visit GitHub</span>
                    <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </header>

          <div className="w-full overflow-hidden rounded-2xl bg-[#F4F4F5] border border-zinc-200/80 aspect-[16/10]">
            <img
              src={portfolioProject.image}
              alt={`${portfolioProject.appName} — Case Study By Muhammad Faiz Fauzan`}
              className="w-full h-full object-cover"
              decoding="async"
              loading="eager"
            />
          </div>
        </div>

        {/* 1. Overview & Hairline Specification Strip */}
        <Reveal>
          <article id="overview" className="scroll-mt-32 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                Overview
              </h2>
              <p className="text-base sm:text-lg text-zinc-700 leading-relaxed max-w-3xl">
                {detail.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-zinc-200/80 divide-y sm:divide-y-0">
              {/* Role */}
              <div className="py-5 sm:pr-6 sm:border-b sm:border-r border-zinc-200/80 space-y-2">
                <h3 className="text-xs font-medium text-zinc-500">My Role</h3>
                {detail.role && detail.role.length > 0 ? (
                  <ul className="space-y-1 text-sm text-zinc-900">
                    {detail.role.map((r, i) => (
                      <li key={i} className="leading-snug">
                        {r}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-zinc-500">Product Design</p>
                )}
              </div>

              {/* Timeline */}
              <div className="py-5 sm:pl-6 sm:border-b border-zinc-200/80 space-y-2">
                <h3 className="text-xs font-medium text-zinc-500">Timeline</h3>
                <p className="text-sm font-medium text-zinc-900 tabular-nums">
                  {detail.timeline || portfolioProject.year}
                </p>
              </div>

              {/* Team */}
              <div className="py-5 sm:pr-6 sm:border-r border-zinc-200/80 space-y-2.5">
                <h3 className="text-xs font-medium text-zinc-500">Team</h3>
                {detail.team && detail.team.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {detail.team.map((member, i) => {
                      const MemberTag = member.linkedin ? 'a' : 'div';
                      const memberProps = member.linkedin
                        ? {
                            href: member.linkedin,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                          }
                        : {};
                      return (
                        <MemberTag
                          key={i}
                          {...memberProps}
                          className="inline-flex items-center gap-2 pr-3 pl-1 py-1 rounded-full bg-white border border-zinc-200/80 hover:border-zinc-300 transition-colors"
                        >
                          <img
                            src={member.image}
                            alt={member.name}
                            width="24"
                            height="24"
                            className="w-6 h-6 rounded-full object-cover border border-zinc-100"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="leading-tight">
                            <span className="block text-xs font-medium text-zinc-900">
                              {member.name}
                            </span>
                            {member.role && (
                              <span className="block text-[10px] text-zinc-500">
                                {member.role}
                              </span>
                            )}
                          </div>
                        </MemberTag>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-700">Solo Project</p>
                )}
              </div>

              {/* Tools Used */}
              <div className="py-5 sm:pl-6 space-y-2.5">
                <h3 className="text-xs font-medium text-zinc-500">
                  Tools Used
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {toolList.map((toolName) => {
                    const icon = toolIcons[toolName];
                    return (
                      <span
                        key={toolName}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-zinc-200/80 text-xs font-medium text-zinc-800"
                      >
                        {icon && <span className="text-sm">{icon}</span>}
                        <span>{toolName}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 2. Problem & Solution (Paired Hairline Editorial Comparison) */}
        {showChallenge && (
          <Reveal>
            <article id="challenge" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                  Problem &amp; Solution
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">
                  Key user friction uncovered during research and how each
                  design decision resolved it.
                </p>
              </div>

              {isPairedChallenge ? (
                <div className="border-y border-zinc-200/80 divide-y divide-zinc-200/80">
                  <div className="hidden lg:grid lg:grid-cols-2 gap-10 py-3 text-xs font-semibold">
                    <div className="flex items-center justify-between text-zinc-950">
                      <span>Problems</span>
                      <span className="font-mono font-normal text-zinc-500 tabular-nums">
                        {String(detail.problems.length).padStart(2, '0')} Items
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#0066FF]">
                      <span>Solutions</span>
                      <span className="font-mono font-normal text-zinc-500 tabular-nums">
                        {String(detail.solutions.length).padStart(2, '0')} Items
                      </span>
                    </div>
                  </div>

                  {detail.problems.map((problem, i) => {
                    const solution = detail.solutions[i];
                    const indexLabel = String(i + 1).padStart(2, '0');
                    return (
                      <div
                        key={i}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 py-6"
                      >
                        <div className="flex gap-4 items-start">
                          <span className="font-mono text-xs font-medium text-zinc-400 tabular-nums pt-1 shrink-0">
                            {indexLabel}
                          </span>
                          <div className="min-w-0 space-y-1.5">
                            <span className="lg:hidden inline-block text-xs font-medium text-zinc-500">
                              Problem
                            </span>
                            <h3 className="text-base sm:text-lg font-semibold text-zinc-950 tracking-tight">
                              {problem.title}
                            </h3>
                            <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                              {problem.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4 items-start lg:border-l lg:border-zinc-200/70 lg:pl-8">
                          <span className="font-mono text-xs font-medium text-[#0066FF] tabular-nums pt-1 shrink-0">
                            {indexLabel}
                          </span>
                          <div className="min-w-0 space-y-1.5">
                            <span className="lg:hidden inline-block text-xs font-medium text-[#0066FF]">
                              Solution
                            </span>
                            <h3 className="text-base sm:text-lg font-semibold text-zinc-950 tracking-tight">
                              {solution.title}
                            </h3>
                            <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                              {solution.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
                  {hasProblems && (
                    <div className="border-t border-zinc-200/80">
                      <div className="flex items-center justify-between py-3 border-b border-zinc-200/80">
                        <span className="text-sm font-semibold text-zinc-950">
                          Problems
                        </span>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">
                          {String(detail.problems.length).padStart(2, '0')} Items
                        </span>
                      </div>
                      <div className="divide-y divide-zinc-200/80">
                        {detail.problems.map((item, i) => (
                          <div key={i} className="py-5 flex gap-4 items-start">
                            <span className="font-mono text-xs font-medium text-zinc-400 tabular-nums pt-1 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-base sm:text-lg font-semibold text-zinc-950 tracking-tight mb-1.5">
                                {item.title}
                              </h3>
                              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {hasSolutions && (
                    <div className="border-t border-zinc-950/20">
                      <div className="flex items-center justify-between py-3 border-b border-zinc-200/80">
                        <span className="text-sm font-semibold text-[#0066FF]">
                          Solutions
                        </span>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">
                          {String(detail.solutions.length).padStart(2, '0')}{' '}
                          Items
                        </span>
                      </div>
                      <div className="divide-y divide-zinc-200/80">
                        {detail.solutions.map((item, i) => (
                          <div key={i} className="py-5 flex gap-4 items-start">
                            <span className="font-mono text-xs font-medium text-[#0066FF] tabular-nums pt-1 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-base sm:text-lg font-semibold text-zinc-950 tracking-tight mb-1.5">
                                {item.title}
                              </h3>
                              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        )}

        {/* 3. Visual Identity (Design System + Logo) */}
        {showVisuals && (
          <div id="visuals" className="scroll-mt-32 space-y-14">
            {showDesignSystemContent && (
              <Reveal>
                <article className="space-y-8">
                  <div className="space-y-2 pb-4 border-b border-zinc-200/80">
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                      Design System
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-600">
                      Foundational color tokens, typeface hierarchy, and reusable
                      UI components.
                    </p>
                  </div>

                  {(hasColors || hasTypography) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                      {hasColors && (
                        <div className="flex flex-col gap-3">
                          <div className="flex items-baseline justify-between">
                            <h3 className="text-base font-semibold text-zinc-950">
                              Color Palette
                            </h3>
                            <span className="text-xs text-zinc-500">
                              Click Swatch To Copy
                            </span>
                          </div>
                          <ColorPalette colors={detail.colors} />
                        </div>
                      )}

                      {hasTypography && (
                        <div className="flex flex-col gap-3">
                          <div className="flex items-baseline justify-between">
                            <h3 className="text-base font-semibold text-zinc-950">
                              Typography
                            </h3>
                            <span className="font-mono text-xs text-zinc-500">
                              {detail.typography.fontFamily}
                            </span>
                          </div>
                          <div className="flex-1 min-h-[280px] sm:min-h-[300px] rounded-2xl border border-zinc-200/80 bg-white p-6 sm:p-7 flex flex-col justify-between">
                            <div>
                              <p
                                className="text-5xl sm:text-6xl font-semibold tracking-tight text-zinc-950 leading-none"
                                style={{
                                  fontFamily: detail.typography.fontFamily,
                                }}
                              >
                                Aa Bb Cc
                              </p>
                              <p
                                className="text-lg text-zinc-400 mt-3 tracking-wide tabular-nums"
                                style={{
                                  fontFamily: detail.typography.fontFamily,
                                }}
                              >
                                0123456789
                              </p>
                            </div>
                            <div className="pt-5 border-t border-zinc-100 space-y-1">
                              <p className="text-base font-semibold text-zinc-950">
                                {detail.typography.fontFamily}
                              </p>
                              {detail.typography.description && (
                                <p className="text-sm text-zinc-600 leading-relaxed">
                                  {detail.typography.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {hasDesignImages && (
                    <div className="space-y-4 pt-2">
                      <h3 className="text-base font-semibold text-zinc-950">
                        Components &amp; Icons
                      </h3>
                      <div className={`grid ${designSystemGridClass} gap-4`}>
                        {detail.designSystemImages.map((imgSrc, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() =>
                              openLightbox(componentLightboxImages, i)
                            }
                            aria-label={`Inspect Component ${i + 1}`}
                            className="group relative rounded-2xl overflow-hidden bg-white border border-zinc-200/80 hover:border-zinc-300 transition-colors duration-200 aspect-[4/3] flex items-center justify-center p-4 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                          >
                            <img
                              src={imgSrc}
                              alt={`${portfolioProject.appName} Design System ${i + 1}`}
                              width="640"
                              height="480"
                              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                              loading="lazy"
                              decoding="async"
                            />
                            <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/95 border border-zinc-200/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <FiMaximize2
                                className="w-3.5 h-3.5 text-zinc-700"
                                aria-hidden="true"
                              />
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            )}

            {showLogoContent && (
              <Reveal>
                <article className="space-y-4">
                  <h3 className="text-base font-semibold text-zinc-950">
                    Brand Identity &amp; Logo
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {logoImagesToRender.map((logo, idx) => (
                      <React.Fragment key={logo.label + '-' + idx}>
                        <div className="relative rounded-2xl p-8 sm:p-12 bg-white border border-zinc-200/80 flex flex-col items-center justify-center min-h-[210px] overflow-hidden">
                          <span className="absolute top-4 left-4 text-xs font-medium text-zinc-400">
                            Light Surface
                          </span>
                          <img
                            src={logo.src}
                            alt={`${portfolioProject.appName} Logo On Light Surface`}
                            width="160"
                            height="96"
                            className="max-h-24 w-auto object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        <div className="relative rounded-2xl p-8 sm:p-12 bg-[#0A0A0B] border border-zinc-800 flex flex-col items-center justify-center min-h-[210px] overflow-hidden">
                          <span className="absolute top-4 left-4 text-xs font-medium text-zinc-500">
                            Dark Surface
                          </span>
                          <img
                            src={logo.src}
                            alt={`${portfolioProject.appName} Logo On Dark Surface`}
                            width="160"
                            height="96"
                            className="max-h-24 w-auto object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </article>
              </Reveal>
            )}
          </div>
        )}

        {/* 4. Design Result + Click-to-Zoom Lightbox */}
        {showResult && (
          <Reveal>
            <article id="design-result" className="scroll-mt-32 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-zinc-200/80">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                    Design Result
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-600">
                    Selected interface screens and key user flows.
                  </p>
                </div>
                <span className="text-xs text-zinc-500">
                  Click Any Screen To Expand
                </span>
              </div>

              <div className="flex flex-col gap-5 sm:gap-6">
                {detail.bentoImages[0] && (
                  <button
                    type="button"
                    onClick={() => openLightbox(resultLightboxImages, 0)}
                    aria-label="Expand Primary Design Screen"
                    className="group relative block w-full rounded-2xl overflow-hidden bg-[#F4F4F5] border border-zinc-200/80 hover:border-zinc-300 transition-colors duration-200 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                  >
                    <div className="overflow-hidden aspect-[16/10] sm:aspect-[16/9] w-full flex items-center justify-center bg-white">
                      <img
                        src={detail.bentoImages[0]}
                        alt={`${portfolioProject.appName} Primary Screen`}
                        width="1280"
                        height="720"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 border border-zinc-200/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <FiMaximize2
                        className="w-3.5 h-3.5 text-zinc-800"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                )}

                {detail.bentoImages.length > 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    {detail.bentoImages.slice(1).map((img, idx) => {
                      const actualIndex = idx + 1;
                      return (
                        <button
                          key={actualIndex}
                          type="button"
                          onClick={() =>
                            openLightbox(resultLightboxImages, actualIndex)
                          }
                          aria-label={`Expand Design Screen ${actualIndex + 1}`}
                          className="group relative block w-full rounded-2xl overflow-hidden bg-[#F4F4F5] border border-zinc-200/80 hover:border-zinc-300 transition-colors duration-200 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                        >
                          <div className="overflow-hidden aspect-[16/10] w-full flex items-center justify-center bg-white p-2 sm:p-3">
                            <img
                              src={img}
                              alt={`${portfolioProject.appName} Screen ${actualIndex + 1}`}
                              width="800"
                              height="500"
                              className="w-full h-full object-contain rounded-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                          <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 border border-zinc-200/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <FiMaximize2
                              className="w-3.5 h-3.5 text-zinc-800"
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        )}

        {/* 5. Prototype */}
        {showPrototype && (
          <Reveal>
            <article id="prototype" className="scroll-mt-32 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-zinc-200/80">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                  Prototype
                </h2>
                <a
                  href={detail.figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-[#0066FF] transition-colors"
                >
                  <span>Open In Figma</span>
                  <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="bg-[#F4F4F5] rounded-2xl border border-zinc-200/80 overflow-hidden">
                <iframe
                  style={{ border: 'none' }}
                  width="100%"
                  height="560"
                  src={detail.figmaLink}
                  allowFullScreen
                  loading="lazy"
                  title={`${portfolioProject.appName} Figma Prototype`}
                />
              </div>
            </article>
          </Reveal>
        )}

        {/* 6. Editorial Up Next Navigation */}
        {allProjects.length > 0 && (
          <Reveal>
            <section className="pt-8 border-t border-zinc-200/80">
              {(() => {
                const currentIndex = allProjects.findIndex((p) => p.id === id);
                if (currentIndex === -1) return null;
                const nextIndex = (currentIndex + 1) % allProjects.length;
                const nextProject = allProjects[nextIndex];
                if (!nextProject) return null;

                return (
                  <Link
                    to={`/portfolio/${nextProject.id}`}
                    className="group flex items-center justify-between gap-6 w-full rounded-2xl p-6 sm:p-8 bg-white border border-zinc-200/80 hover:border-zinc-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <span className="text-xs font-medium text-zinc-500">
                        Up Next
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 group-hover:text-[#0066FF] transition-colors truncate">
                        {nextProject.appName}
                      </h2>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 group-hover:text-zinc-950 transition-colors pt-1">
                        <span>Explore Case Study</span>
                        <FiArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    {nextProject.logo && (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#FAFAFA] border border-zinc-200/70 flex items-center justify-center p-3 shrink-0">
                        <img
                          src={nextProject.logo}
                          alt={`${nextProject.appName} Logo`}
                          width="80"
                          height="80"
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                  </Link>
                );
              })()}
            </section>
          </Reveal>
        )}
      </section>

      <ScrollToTopProgress />

      <ImageLightbox
        images={lightboxState.images}
        activeIndex={lightboxState.activeIndex}
        onClose={() => setLightboxState({ images: [], activeIndex: null })}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, activeIndex: nextIndex }))
        }
      />
    </div>
  );
}
