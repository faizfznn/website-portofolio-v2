import { Link, useLocation } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

export default function ProjectCard({ project, isFullWidth }) {
  const location = useLocation();
  const fromPage = location.pathname === '/' ? 'home' : 'portfolio';

  return (
    <Link
      to={`/portfolio/${project.id}`}
      state={{ from: fromPage }}
      data-cursor-project="true"
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded-2xl"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#F4F4F5] border border-zinc-200/80 transition-colors duration-300 group-hover:border-zinc-300">
        <div
          className={`overflow-hidden flex items-center justify-center ${
            isFullWidth
              ? 'aspect-[16/9] md:aspect-[21/10]'
              : 'aspect-[16/10]'
          }`}
        >
          <img
            src={project.image}
            alt={project.appName}
            className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] ${
              isFullWidth
                ? 'object-contain object-center p-4 sm:p-6'
                : 'object-cover object-center'
            }`}
            loading="lazy"
            height="384"
            width="840"
            decoding="async"
          />
        </div>

        <div className="absolute top-3.5 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="w-8 h-8 rounded-full bg-white/95 border border-zinc-200/80 flex items-center justify-center shadow-xs">
            <FiArrowUpRight className="w-4 h-4 text-zinc-950" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 transition-colors duration-200 group-hover:text-[#0066FF]">
            {project.appName}
          </h3>
          <div className="flex items-center gap-2 shrink-0 text-xs text-zinc-500">
            <span className="hidden sm:inline">
              {project.role || 'Product Design'}
            </span>
            <span className="hidden sm:inline text-zinc-300" aria-hidden="true">
              /
            </span>
            <span className="font-mono tabular-nums">
              {project.year || '2025'}
            </span>
          </div>
        </div>

        {project.description && (
          <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
            {project.description}
          </p>
        )}

        {project.tags?.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs text-zinc-600 bg-zinc-100/80 border border-zinc-200/70 rounded-md px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
