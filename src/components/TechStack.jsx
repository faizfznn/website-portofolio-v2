import Reveal from './Reveal';
import Marquee from 'react-fast-marquee';

// eslint-disable-next-line no-unused-vars
function TechIcon({ name, Icon, size = 'md', theme = 'light' }) {
  const dims =
    size === 'sm'
      ? 'w-9 h-9 md:w-10 md:h-10'
      : 'w-12 h-12';
  const iconSizeClass = size === 'sm' ? 'text-xl' : 'text-2xl';
  const iconColorBase =
    theme === 'dark'
      ? 'text-zinc-200 group-hover:text-white'
      : 'text-zinc-700 group-hover:text-zinc-950';

  return (
    <span
      className={`group relative shrink-0 flex items-center justify-center ${dims} rounded-xl ${
        theme === 'dark'
          ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
          : 'bg-white border-zinc-200/80 hover:border-zinc-300'
      } border transition-colors duration-200`}
      title={name}
      aria-label={name}
      tabIndex={0}
    >
      <Icon className={`${iconColorBase} transition-colors duration-200 ${iconSizeClass}`} />
      {theme !== 'dark' && (
        <span
          className="absolute -top-8 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform duration-150 bg-zinc-950 text-white text-[11px] px-2 py-0.5 rounded-md pointer-events-none whitespace-nowrap z-10"
          role="tooltip"
        >
          {name}
        </span>
      )}
    </span>
  );
}

// eslint-disable-next-line no-unused-vars
function CarouselIcon({ name, Icon }) {
  return (
    <div className="group/icon flex flex-col items-center mx-3.5 md:mx-4 cursor-default select-none">
      <div className="relative w-13 h-13 md:w-14 md:h-14 flex items-center justify-center rounded-xl bg-white border border-zinc-200/80 transition-colors duration-200 group-hover/icon:border-zinc-400">
        <Icon className="text-xl md:text-2xl text-zinc-600 transition-colors duration-200 group-hover/icon:text-zinc-950" />
      </div>
      <span className="mt-2 text-[11px] md:text-xs font-medium text-zinc-500 transition-colors duration-200 group-hover/icon:text-zinc-950 whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

function TechStack({ items = [], title = 'Tech Stack', variant = 'strip' }) {
  const containerBase =
    'rounded-2xl bg-white border border-zinc-200/80 mb-10';

  if (!items || items.length === 0) return null;

  if (variant === 'carousel') {
    return (
      <section className="w-full py-10 md:py-12 border-y border-zinc-200/80 overflow-hidden relative">
        <div className="max-w-6xl mx-auto px-1 sm:px-2 mb-7 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
          <h2 className="text-base font-semibold tracking-tight text-zinc-950">
            {title}
          </h2>
          <p className="text-sm text-zinc-500">
            Tools I Use Day-To-Day
          </p>
        </div>

        <div className="w-full relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-[#fafafa] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-[#fafafa] to-transparent z-20 pointer-events-none" />

          <Marquee gradient={false} speed={26} autoFill pauseOnHover className="py-1">
            {items.map(({ name, Icon }) => (
              <CarouselIcon key={name} name={name} Icon={Icon} />
            ))}
          </Marquee>
        </div>
      </section>
    );
  }

  return (
    <div className="w-full mt-8">
      <Reveal>
        <div className={`${containerBase} p-5`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
              {title}
            </h2>
          </div>

          {variant === 'strip' ? (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
              {items.map(({ name, Icon }) => (
                <TechIcon key={name} name={name} Icon={Icon} size="sm" theme="light" />
              ))}
            </div>
          ) : variant === 'grid' ? (
            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-9 gap-3">
              {items.map(({ name, Icon }) => (
                <TechIcon key={name} name={name} Icon={Icon} size="md" theme="light" />
              ))}
            </div>
          ) : (
            <div className="w-full rounded-2xl p-6 sm:p-8 bg-[#0A0A0B] text-white border border-zinc-800">
              <p className="text-sm text-zinc-400 mb-6">Tools I Use Day-To-Day</p>
              <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-9 gap-3">
                {items.map(({ name, Icon }) => (
                  <span key={name} className="flex items-center justify-center">
                    <TechIcon name={name} Icon={Icon} size="md" theme="dark" />
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}

export default TechStack;
