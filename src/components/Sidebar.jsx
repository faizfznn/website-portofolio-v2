import React, { useEffect, useState, useRef } from 'react';
import { useLenis } from 'lenis/react';

const Sidebar = ({ items }) => {
  const lenis = useLenis();
  const defaultSections = [{ id: 'overview', label: 'Overview' }];
  const sections = items && items.length > 0 ? items : defaultSections;

  const [activeId, setActiveId] = useState(sections[0]?.id);
  const indicatorRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current = itemsRef.current.slice(0, sections.length);
  }, [sections]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-15% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (el) observer.unobserve(el);
      });
    };
  }, [sections]);

  useEffect(() => {
    const activeItemIndex = sections.findIndex((sec) => sec.id === activeId);
    const activeItem = itemsRef.current[activeItemIndex];

    if (activeItem && indicatorRef.current) {
      indicatorRef.current.style.transform = `translateY(${activeItem.offsetTop}px)`;
      indicatorRef.current.style.height = `${activeItem.offsetHeight}px`;
    }
  }, [activeId, sections]);

  return (
    <nav aria-label="Case Study Sections" className="relative border-l border-zinc-200/80">
      <div
        ref={indicatorRef}
        aria-hidden="true"
        className="absolute -left-[1.5px] top-0 w-[2px] h-5 bg-[#0066FF] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />

      <ul className="space-y-1 pl-4">
        {sections.map((section, index) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id} ref={(el) => (itemsRef.current[index] = el)}>
              <a
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveId(section.id);
                  if (lenis) {
                    lenis.scrollTo(`#${section.id}`, { offset: -112 });
                  } else {
                    const element = document.getElementById(section.id);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`block py-1.5 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded-xs ${
                  isActive
                    ? 'text-zinc-950 font-semibold'
                    : 'text-zinc-500 font-normal hover:text-zinc-950'
                }`}
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Sidebar;
