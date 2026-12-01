import { Sprout, ArrowRight } from "lucide-react";
import commod from "../assets/commod.png";

export default function Commodities() {
  return (
    <section id="commodities" className="scroll-mt-[89px] bg-white">
      <div className="mx-auto max-w-[1400px] px-6 py-12 sm:px-8 lg:py-16 xl:px-12">
        {/* Section heading (center) */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-900
           via-green-800 to-green-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent
            sm:text-4xl lg:text-4xl">
            <Sprout className="h-7 w-7 shrink-0 text-green-700 sm:h-9 sm:w-9" aria-hidden="true" />
            Our Commodities
          </h2>
          <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" aria-hidden="true" />
        </div>

        {/* Makhana banner: pic poori width aur poori dikhti hai (crop/zoom nahi) */}
        <article className="relative mt-10 overflow-hidden rounded-3xl border border-green-100 bg-green-50 shadow-md">
          {/* Image: width poori, height apne ratio se */}
          <img
            src={commod}
            alt="Makhana (fox nuts) in a wooden bowl with green leaves"
            className="block h-auto w-full"
          />

          {/* Text: md se upar pic ke upar left me, mobile pe pic ke neeche */}
          <div className="p-6 sm:p-8 md:absolute md:inset-0 md:flex md:flex-col md:justify-center md:p-8 lg:p-14">
            <div className="max-w-[460px]">
              <h3 className="text-3xl font-extrabold tracking-tight text-green-900 md:text-3xl lg:text-4xl xl:text-5xl">
                Makhana
              </h3>
              <p className="mt-2 text-lg font-semibold text-green-800 md:text-base lg:text-xl">
                Our Key Agricultural Product
              </p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-gray-700 md:text-sm lg:mt-4 lg:text-lg">
                A premium superfood with growing market potential.
              </p>

              <a
                href="#makhana" // abhi is id ka section nahi hai, baad me jod denge
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-800 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-green-900/20 transition hover:-translate-y-0.5 hover:bg-green-900 md:mt-5 md:px-5 md:py-2.5 lg:mt-7 lg:px-6 lg:py-3 lg:text-base"
              >
                Know More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}