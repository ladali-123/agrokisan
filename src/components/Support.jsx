import part2 from "../assets/part2.jpg";
import part3 from "../assets/part3.jpg";
import part4 from "../assets/part4.jpg";

import sup1 from "../assets/sup1.png";
import sup2 from "../assets/sup2.png";
import sup3 from "../assets/sup3.png";
import sup4 from "../assets/sup4.png";

const PARTNERS = [
  { id: 1, image: part2, alt: "Partner 1" },
  { id: 2, image: part3, alt: "Partner 2" },
  { id: 3, image: part4, alt: "Partner 3" },
];

const SUPPORTERS = [
  { id: 1, image: sup1, alt: "Supporter 1" },
  { id: 2, image: sup2, alt: "Supporter 2" },
  { id: 3, image: sup3, alt: "Supporter 3" },
  { id: 4, image: sup4, alt: "Supporter 4" },
];

function LogoGrid({ items }) {
  const isThree = items.length === 3;

  return (
    <ul
      className={`mx-auto mt-8 grid w-full lg:mt-10 ${
        isThree
          ? "max-w-[1000px] grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10 lg:gap-16"
          : "max-w-[1050px] grid-cols-2 gap-7 sm:gap-9 lg:grid-cols-4 lg:gap-10"
      }`}
    >
      {items.map((s) => (
        <li
          key={s.id}
          className="group relative flex h-[135px] items-center justify-center overflow-hidden rounded-xl border border-green-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-400 hover:shadow-lg hover:shadow-green-900/10 sm:h-[155px] sm:p-4"
        >
          <img
            src={s.image}
            alt={s.alt}
            loading="lazy"
            className="block h-full max-h-[120px] w-full max-w-[240px] object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-green-700 to-emerald-400 transition-all duration-300 group-hover:w-1/2" />
        </li>
      ))}
    </ul>
  );
}

export default function PartnersSupporters() {
  return (
    <>
      {/* Partners Section */}
      <section id="partners" className="scroll-mt-[89px] bg-white">
        <div className="mx-auto max-w-[1600px] px-6 pb-12 pt-14 sm:px-10 lg:px-12 lg:pb-14 lg:pt-16 xl:px-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-green-950 sm:text-4xl">
              Our Partners
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-green-600" />
          </div>

          <LogoGrid items={PARTNERS} />
        </div>
      </section>

      {/* Supporters Section */}
      <section
        id="supporters"
        className="scroll-mt-[89px] bg-gradient-to-br from-green-50 via-emerald-50 to-green-100"
      >
        <div className="mx-auto max-w-[1600px] px-6 pb-20 pt-14 sm:px-10 lg:px-12 lg:pb-24 lg:pt-16 xl:px-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-green-950 sm:text-4xl">
              Our Supporters
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-green-600" />
          </div>

          <LogoGrid items={SUPPORTERS} />
        </div>
      </section>
    </>
  );
}