import { Sprout, MapPin, Package, Users, Handshake, ArrowRight } from "lucide-react";
import banner from "../assets/banner.png";

const STATS = [
  { icon: Sprout, value: "100+", label: "Agribusinesses" },
  { icon: MapPin, value: "50+", label: "Districts" },
  { icon: Package, value: "10+", label: "Products" },
  { icon: Users, value: "1M+", label: "Farmers Reached" },
  { icon: Handshake, value: "20+", label: "Partners" },
];

export default function Impact() {
  return (
    <section id="impact" className="scroll-mt-[89px] bg-white py-5 lg:py-8">
      {/* Full-width banner, halka border radius, koi overlay nahi */}
      <article className="relative isolate w-full overflow-hidden rounded-xl bg-green-950">
        {/* Content: container ke andar, baaki page ke alignment me */}
        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col gap-6 px-6 py-6 sm:px-8 lg:flex-row lg:items-center lg:gap-0 lg:py-5 lg:pr-[24%] xl:px-12 xl:pr-[24%]">
          {/* Left: text */}
          <div className="lg:w-[34%] lg:shrink-0 lg:pr-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Our Impact</h2>
            <p className="mt-1 text-base font-semibold text-lime-300 underline decoration-lime-400 decoration-2 underline-offset-4 sm:text-lg">
              Creating Meaningful Impact in Agriculture
            </p>
            <p className="mt-2 text-sm leading-relaxed text-green-50">
              Through innovation and collaboration, we are building a stronger agricultural ecosystem for a better
              tomorrow.
            </p>
            <a
              href="#impact-details" // abhi is id ka section nahi hai, baad me jod denge
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-900 shadow transition hover:-translate-y-0.5 hover:bg-green-50"
            >
              Know More
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Middle: stats */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:flex-1 lg:grid-cols-5 lg:gap-0 lg:border-l lg:border-green-400">
            {STATS.map(({ icon: Icon, value, label }, i) => (
              <div
                key={label}
                className={`flex flex-col items-center text-center ${
                  i === STATS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                } ${i > 0 ? "lg:border-l lg:border-green-400" : ""} lg:px-5 xl:px-7`}
              >
                <Icon className="h-6 w-6 text-lime-400 sm:h-7 sm:w-7" strokeWidth={1.75} aria-hidden="true" />
                <p className="mt-1.5 text-xl font-bold text-white sm:text-2xl">{value}</p>
                <p className="text-xs text-green-50 sm:text-[13px]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image: desktop pe poore banner ke peeche, mobile pe text ke neeche */}
        <img
          src={banner}
          alt="Farmer with arms open in a green field"
          className="block h-48 w-full object-cover object-right sm:h-56 lg:absolute lg:inset-0 lg:-z-20 lg:h-full"
        />
      </article>
    </section>
  );
}