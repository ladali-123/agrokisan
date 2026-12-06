
import part1 from "../assets/part1.jpg";
import part2 from "../assets/part2.jpg";
import part3 from "../assets/part3.jpg";
import part4 from "../assets/part4.jpg";
import sup1 from "../assets/sup1.png";
import sup2 from "../assets/sup2.png";
import sup3 from "../assets/sup3.png";
import sup4 from "../assets/sup4.png";

const PARTNERS = [
  { id: 1, image: part1, alt: "Partner 1" },
  { id: 2, image: part2, alt: "Partner 2" },
  { id: 3, image: part3, alt: "Partner 3" },
  { id: 4, image: part4, alt: "Partner 4" },
];

const SUPPORTERS = [
  { id: 1, image: sup1, alt: "Supporter 1" },
  { id: 2, image: sup2, alt: "Supporter 2" },
  { id: 3, image: sup3, alt: "Supporter 3" },
  { id: 4, image: sup4, alt: "Supporter 4" },
];

// Logo Grid
function LogoGrid({ items }) {
  return (
    <ul className="mx-auto mt-8 grid w-full max-w-[1200px] grid-cols-2 gap-5 sm:gap-7 lg:mt-10 lg:grid-cols-4 lg:gap-8">
      {items.map((s) => (
        <li
          key={s.id}
          className="group relative flex h-[135px] items-center justify-center overflow-hidden rounded-xl border border-green-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-400 hover:shadow-lg hover:shadow-green-900/10 sm:h-[155px] sm:p-4"
        >
          <img
            src={s.image}
            alt={s.alt}
            loading="lazy"
            className="block h-full max-h-[125px] w-full max-w-[230px] object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-green-700 to-emerald-400 transition-all duration-300 group-hover:w-1/2" />
        </li>
      ))}
    </ul>
  );
}

export default function PartnersSupporters() {
  return (
    <section aria-label="Partners and Supporters">

      {/* OUR PARTNERS */}
      <div
        id="partners"
        className="scroll-mt-[89px] bg-white"
      >
        <div className="mx-auto w-full max-w-[1600px] px-6 pb-12 pt-14 sm:px-10 lg:px-12 lg:pb-14 lg:pt-16 xl:px-16">

          <div className="mx-auto max-w-3xl text-center">

            <h2 className="bg-gradient-to-r from-green-900 via-green-800 to-green-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
              Our Partners
            </h2>

            <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" />

            <p className="mt-3 text-base font-semibold text-green-800 sm:text-lg">
              Growing Together Through Strategic Partnerships
            </p>

          </div>

          <LogoGrid items={PARTNERS} />

        </div>
      </div>

      {/* OUR SUPPORTERS */}
      <div
        id="supporters"
        className="scroll-mt-[89px] bg-gradient-to-br from-green-50 via-green-50 to-green-100"
      >
        <div className="mx-auto w-full max-w-[1600px] px-6 pb-20 pt-14 sm:px-10 lg:px-12 lg:pb-24 lg:pt-16 xl:px-16">

          <div className="mx-auto max-w-3xl text-center">

            <h2 className="bg-gradient-to-r from-green-900 via-green-800 to-green-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
              Our Supporters
            </h2>

            <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" />

            <p className="mt-3 text-base font-semibold text-green-800 sm:text-lg">
              Supported by an Ecosystem That Believes in Agricultural Innovation
            </p>

          </div>

          <LogoGrid items={SUPPORTERS} />

        </div>
      </div>

    </section>
  );
}
