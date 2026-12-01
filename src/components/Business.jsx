import { Sprout, ArrowRight } from "lucide-react";
import sunrise from "../assets/sunrise.png";
import makhana from "../assets/makhana.png";

const BUSINESSES = [
  {
    id: "agri-tech",
    number: "01",
    image: sunrise,
    alt: "Modern greenhouse farming at sunrise",
    title: "Agri-Tech",
    text: "Technology-driven solutions for modern agriculture.",
    tags: ["Modern Farming", "Soilless Farming", "Sustainable Agriculture"],
    cta: "Explore Agri-Tech",
    href: "#agri-tech", // abhi is id ka section nahi hai, baad me jod denge
  },
  {
    id: "post-harvest",
    number: "02",
    image: makhana,
    alt: "Makhana (fox nuts) in a basket",
    title: "Post-Harvest Management",
    text: "Adding value beyond harvest, with a focus on Makhana.",
    tags: ["Quality & Preservation", "Value Addition", "Makhana Value Chain"],
    cta: "Explore Makhana",
    href: "#commodities",
  },
];

export default function Businesses() {
  return (
    <section id="businesses" className="scroll-mt-[89px] bg-green-50/70">
      <div className="mx-auto max-w-[1400px] px-6 py-12 sm:px-8 lg:py-12 xl:px-12">
        {/* Heading (center) */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-900
           via-green-800 to-green-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent
            sm:text-4xl lg:text-4xl">
            <Sprout className="h-7 w-7 shrink-0 text-green-700 sm:h-9 sm:w-9" aria-hidden="true" />
            Our Businesses
          </h2>
          <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" aria-hidden="true" />
          <p className="mt-4 text-base text-gray-700 sm:text-lg">
            Innovative Solutions for a Stronger Agricultural Ecosystem
          </p>
        </div>

        {/* Cards: xl pe side by side, us se chhote screen pe ek ke neeche ek */}
        <div className="mt-10 grid gap-6 xl:grid-cols-2 xl:gap-8">
          {BUSINESSES.map((b) => (
            <article
              key={b.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10 sm:min-h-[260px] sm:flex-row"
            >
              {/* Left half: image */}
              <div className="relative h-48 overflow-hidden sm:h-auto sm:w-1/2">
                <img
                  src={b.image}
                  alt={b.alt}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold tracking-wide text-green-800 shadow">
                  {b.number}
                </span>
              </div>

              {/* Right half: text */}
              <div className="flex flex-col p-5 sm:w-1/2 sm:p-6">
                <h3 className="text-xl font-bold text-green-900 sm:text-2xl">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">{b.text}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {b.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800 ring-1 ring-green-200"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <a
                    href={b.href}
                    className="inline-flex items-center gap-2.5 text-sm font-semibold text-green-800 transition hover:text-green-600 sm:text-base"
                  >
                    {b.cta}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-800 text-white transition group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}