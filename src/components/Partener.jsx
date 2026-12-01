import { Sprout } from "lucide-react";
import part1 from "../assets/part1.jpg";
import part2 from "../assets/part2.jpg";
import part3 from "../assets/part3.jpg";
import part4 from "../assets/part4.jpg";

// Alt text baad me asli supporter ke naam se badal dena
const SUPPORTERS = [
  { id: 1, image: part1, alt: "Supporter 1" },
  { id: 2, image: part2, alt: "Supporter 2" },
  { id: 3, image: part3, alt: "Supporter 3" },
  { id: 4, image: part4, alt: "Supporter 4" },
];

export default function Supporters() {
  return (
    <section id="supporters" className="scroll-mt-[89px] bg-white">
      <div className="mx-auto max-w-[1400px] px-6 py-12 sm:px-8 lg:py-162xl:px-12">
        {/* Headline (center) */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-900
           via-green-800 to-green-600 bg-clip-text text-3xl font-bold tracking-tight
            text-transparent sm:text-4xl lg:text-4xl">
            <Sprout className="h-7 w-7 shrink-0 text-green-700 sm:h-9 sm:w-9" aria-hidden="true" />
            Our Partners
          </h2>
          <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" aria-hidden="true" />
          <p className="mt-4 text-base font-semibold text-green-800 sm:text-sm">
            Growing Together Through Strategic Partnerships
          </p>
        </div>

        {/* 4 pics: left-right failaye hue, beech me zyada space. Mobile/tablet pe 2, desktop pe 4 */}
        <ul className="mx-auto mt-10 grid max-w-[1100px] grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4 lg:gap-12">
          {SUPPORTERS.map((s) => (
            <li
              key={s.id}
              className="group flex items-center justify-center overflow-hidden rounded-xl border border-green-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-md hover:shadow-green-900/10"
            >
              <img
                src={s.image}
                alt={s.alt}
                className="aspect-[3/2] w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}