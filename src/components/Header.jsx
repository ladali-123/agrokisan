import { useEffect, useRef, useState } from "react";
import { Tractor, MapPin, Package, Users } from "lucide-react";

const STATS = [
  { icon: Tractor, value: 5000, suffix: "+", label: "Farmers" },
  { icon: MapPin, value: 10, suffix: "+", label: "Districts" },
  { icon: Package, value: 8, suffix: "+", label: "Products" },
  { icon: Users, value: 10, suffix: "+", label: "FPOs" },
];

// Screen pe aane par number 0 se value tak gina jata hai (ek hi baar)
function useCountUp(target, duration = 1500) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      raf = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(raf);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3); // ease-out
          setCount(Math.round(target * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return [ref, count];
}

function Stat({ icon: Icon, value, suffix, label, divider }) {
  const [ref, count] = useCountUp(value);

  return (
    <div
      ref={ref}
      className={`group flex items-center justify-center gap-2.5 ${
        divider ? "sm:border-l-2 sm:border-green-500" : ""
      }`}
    >
      {/* Icon badge: aur chhota */}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-800 text-white shadow-md ring-2 ring-green-200 transition duration-300 group-hover:scale-110 sm:h-9 sm:w-9">
        <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      </span>

      <div className="leading-none">
        <p className="text-xl font-bold tracking-tight text-green-900 sm:text-2xl lg:text-3xl">
          {count}
          {suffix}
        </p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-green-800 sm:text-xs">{label}</p>
      </div>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section
      aria-label="AgroKisan in numbers"
      className="border-y border-green-200 bg-gradient-to-r from-green-100 via-white to-green-100"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-4 gap-y-3 px-6 py-3 sm:grid-cols-4 sm:gap-y-0 sm:px-8 sm:py-3.5 xl:px-12">
        {STATS.map((s, i) => (
          <Stat key={s.label} {...s} divider={i > 0} />
        ))}
      </div>
    </section>
  );
}