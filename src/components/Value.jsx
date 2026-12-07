import {  Store, Truck, Handshake, Factory } from "lucide-react";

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
      className="scroll-mt-[89px] relative overflow-hidden bg-gradient-to-b from-[#f1f8f1] via-white to-[#edf6ed]"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-green-200/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-emerald-200/30 blur-[110px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-12 sm:px-8 xl:px-10">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

        

          <h2 className="mt-5 bg-gradient-to-r from-green-950 via-green-800 to-green-600 bg-clip-text
           text-3xl font-bold leading-tight tracking-tight text-transparent sm:text-4xl lg:text-[40px]">
            {TITLE}
          </h2>

          <span className="mx-auto mt-5 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" />

          
        </div>

        {/* Cards */}
        <div className="mt-10 mb-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SOLUTIONS.map(({ icon: Icon, image, title, text }) => (
            <article
              key={title}
              className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:border-green-800 hover:bg-green-800 hover:shadow-lg"
            >
              <div className="h-28 overflow-hidden">
                <img
                  src={image}
                  alt=""
                  className="h-[calc(100%+6px)] w-full object-cover object-bottom"
                />
              </div>

              <div className="min-h-[170px] p-6">
                <div className="flex items-start gap-3">
                  <Icon
                    size={24}
                    strokeWidth={1.6}
                    className="mt-0.5 shrink-0 text-green-800 transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold leading-snug text-gray-900 transition-colors group-hover:text-white">
                    {title}
                  </h3>
                </div>
                <p className="mt-4 text-[15px] leading-7 text-gray-600 transition-colors group-hover:text-green-50">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}