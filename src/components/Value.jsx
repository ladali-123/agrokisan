
import {
  Sprout,
  Store,
  Truck,
  Handshake,
  Factory,
} from "lucide-react";

import value1 from "../assets/value1.png";
import value2 from "../assets/value2.png";
import value3 from "../assets/value3.png";
import value4 from "../assets/value4.png";

const TITLE = "Building Smarter Agricultural Value Chains";

const SOLUTIONS = [
  {
    icon: Store,
    image: value1,
    title: "Digital Agriculture Marketplace",
    text: "A digital platform connecting farmers, FPOs, suppliers and buyers for seamless commodity trading.",
  },
  {
    icon: Truck,
    image: value2,
    title: "Agricultural Supply Chain",
    text: "Simplifying commodity aggregation, procurement, quality management and logistics.",
  },
  {
    icon: Handshake,
    image: value3,
    title: "Market Linkages",
    text: "Connecting farmers and FPOs with buyers and creating better market opportunities.",
  },
  {
    icon: Factory,
    image: value4,
    title: "Value Addition & Processing",
    text: "Promoting grading, sorting, packaging and processing to enhance commodity value.",
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="scroll-mt-[89px] bg-green-50/70"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-14 sm:px-8 lg:py-16 xl:px-8">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-900 via-green-800 to-green-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl lg:text-4xl">
            <Sprout
              className="h-6 w-6 shrink-0 text-green-700 sm:h-8 sm:w-8"
              aria-hidden="true"
            />
            {TITLE}
          </h2>

          <span
            className="mx-auto mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400"
            aria-hidden="true"
          />

        
        </div>

        {/* Solution Cards */}
        <ul className="mt-9 flex flex-wrap justify-center gap-5 lg:mt-11">
          {SOLUTIONS.map(({ icon: Icon, image, title, text }) => (
            <li
              key={title}
              className="group relative w-full overflow-hidden rounded-2xl border border-green-100 bg-white shadow-[0_4px_18px_rgba(20,83,45,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-green-200 hover:shadow-[0_12px_28px_rgba(20,83,45,0.12)] sm:w-[calc(50%-10px)] xl:w-[calc(25%-15px)]"
            >
              {/* Bottom Image */}
              <img
                src={image}
                alt=""
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Content */}
              <div className="relative z-10 px-5 pb-[26%] pt-6 text-center">

                {/* Icon */}
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-green-200 bg-green-50 text-green-700 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-green-700 group-hover:text-white">
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>

                {/* Title */}
                <h3 className="mt-3 text-[17px] font-bold leading-snug text-green-950">
                  {title}
                </h3>

                {/* Description */}
                <p className="mt-3.5 text-sm font-medium leading-relaxed text-gray-700">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
