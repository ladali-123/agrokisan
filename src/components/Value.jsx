import { Sprout, Store, Truck, Handshake, Factory, Laptop } from "lucide-react";
import value1 from "../assets/value1.png";
import value2 from "../assets/value2.png";
import value3 from "../assets/value3.png";
import value4 from "../assets/value4.png";
import value5 from "../assets/value5.png";

const TITLE = "Building Smarter Agricultural Value Chains";

const SOLUTIONS = [
  {
    icon: Store,
    image: value1,
    title: "Digital Agriculture Marketplace",
    text: "A technology-enabled platform facilitating connections between farmers, FPOs, traders, processors and institutional buyers for efficient agricultural commodity trading and market access.",
  },
  {
    icon: Truck,
    image: value2,
    title: "Agricultural Commodity Supply Chain",
    text: "Facilitating commodity aggregation, procurement, quality assessment, logistics coordination and B2B supply chain management.",
  },
  {
    icon: Handshake,
    image: value3,
    title: "Market Linkage & Buyer Connections",
    text: "Connecting farmers and FPOs with wholesalers, processors, exporters, food manufacturers, retailers and institutional buyers.",
  },
  {
    icon: Factory,
    image: value4,
    title: "Value Addition & Processing",
    text: "Promoting agricultural processing, grading, sorting, packaging and value-added product development to improve commodity value realization.",
  },
  {
    icon: Laptop,
    image: value5,
    title: "Digital Solutions for Agribusinesses",
    text: "Providing technology-enabled solutions for procurement management, supplier discovery, commodity sourcing, transaction coordination and supply chain visibility.",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-[89px] bg-green-50/70">
      <div className="mx-auto max-w-[1400px] px-6 py-8 sm:px-8 lg:py-10 xl:px-12">
        {/* Heading (center) */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-900 via-green-800 to-green-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl lg:text-4xl">
            <Sprout className="h-6 w-6 shrink-0 text-green-700 sm:h-8 sm:w-8" aria-hidden="true" />
            {TITLE}
          </h2>
          <span className="mx-auto mt-2 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" aria-hidden="true" />
        </div>

        {/* Cards: mobile 1, tablet 2, laptop 3, bade screen pe 5. Aakhri row hamesha beech me */}
        <ul className="mt-6 flex flex-wrap justify-center gap-4 lg:mt-8 lg:gap-5">
          {SOLUTIONS.map(({ icon: Icon, image, title, text }) => (
            <li
              key={title}
              className="group relative w-full overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10 sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-13.4px)] xl:w-[calc(20%-16px)]"
            >
              {/* Pic: card ke neeche chipki, uska upar ka white fade text ke neeche tak aata hai */}
              <img
                src={image}
                alt=""
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 w-full object-cover object-bottom"
              />

              {/* Text: pic ke upar (z-10), neeche ki padding kam taaki gap na bane */}
              <div className="relative z-10 px-4 pb-14 pt-3 text-center">
                {/* Halka outline icon (fill nahi) */}
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-700 ring-1 ring-green-200 transition duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>

                <h3 className="mt-2 text-[17px] font-bold leading-snug text-green-900">{title}</h3>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-gray-800">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}