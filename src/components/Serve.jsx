import { Sprout, Tractor, Users, Warehouse, Building2 } from "lucide-react";
import serve from "../assets/serve.png";

const TITLE = "Whom We Serve";

const AUDIENCE = [
  {
    icon: Tractor,
    title: "Farmers",
    text: "Access new markets, connect with buyers and explore better selling opportunities.",
  },
  {
    icon: Users,
    title: "Farmer Producer Organisations (FPOs)",
    text: "Aggregate produce, strengthen collective marketing and connect with institutional buyers.",
  },
  {
    icon: Warehouse,
    title: "Agribusiness Enterprises",
    text: "Find reliable suppliers, simplify procurement and strengthen sourcing networks.",
  },
  {
    icon: Building2,
    title: "Corporates",
    text: "Connect with agricultural suppliers, streamline bulk procurement and build efficient supply chains.",
  },
];

export default function WhomWeServe() {
  return (
    <section
      id="whom-we-serve"
      className="scroll-mt-[89px] border-t border-green-800 bg-gradient-to-br from-green-950 via-green-900 to-green-700"
    >
      <div className="mx-auto max-w-[1400px] px-6 pb-8 pt-12 sm:px-8 lg:pb-10 lg:pt-16 xl:px-12">
        {/* Heading (center) */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="inline-flex items-center justify-center gap-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            <Sprout className="h-6 w-6 shrink-0 text-green-300 sm:h-8 sm:w-8" aria-hidden="true" />
            {TITLE}
          </h2>
          <span className="mx-auto mt-2 block h-1 w-20 rounded-full bg-gradient-to-r from-green-300 to-green-500" aria-hidden="true" />
        </div>

        {/* Cards: mobile 1, tablet+ 2 (4 cards = 2x2), beech me zyada gap */}
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:gap-8">
          {AUDIENCE.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
            >
              {/* Pic: card ke neeche chipki, text uske upar */}
              <img
                src={serve}
                alt=""
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 w-full object-cover object-bottom"
              />

              {/* Content: icon left, green line, text right */}
              <div className="relative z-10 flex items-start gap-3 px-4 pb-16 pt-4 sm:gap-4 sm:px-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700 ring-1 ring-green-200 transition duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.5} aria-hidden="true" />
                </span>

                <div className="min-w-0 border-l-2 border-green-700 pl-3 sm:pl-4">
                  <h3 className="text-[17px] font-bold leading-snug text-green-900">{title}</h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-gray-800">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}