import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[460px] scroll-mt-[89px] items-center overflow-hidden bg-white sm:min-h-[500px] lg:block lg:min-h-0"
    >
      {/* Mobile aur tablet: pic ka right part, bina blur ke, poore section ke peeche */}
      <img
        src={hero}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-right lg:hidden"
      />

      {/* Desktop: pic apni asli shape me (crop/zoom nahi), text uske upar */}
      <img
        src={hero}
        alt="Farmers, FPOs and buyers connecting at an agricultural market with a tablet"
        className="hidden h-auto w-full lg:block"
      />

      {/* Text: desktop pe pic ke upar left me, vertically center. Mobile/tablet pe pic ke upar */}
      <div className="relative w-full lg:absolute lg:inset-0 lg:flex lg:items-center">
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-8 lg:px-8 lg:py-0 xl:px-12">
          {/* Mobile/tablet: text white panel ke andar (visibility ke liye). Desktop: panel nahi */}
          <div className="max-w-xl rounded-2xl bg-white/85 p-5 shadow-lg backdrop-blur-sm sm:p-7 md:max-w-[660px] lg:max-w-[50%] lg:rounded-none lg:bg-transparent lg:p-0 lg:pl-4 lg:shadow-none lg:backdrop-blur-none">
            {/* md se upar teen lines: har hissa alag line pe, key words green me */}
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-green-900 md:text-4xl lg:text-[27px] xl:text-4xl">
              <span className="md:block">Enhancing Agricultural Value </span>
              <span className="md:block">
                Through Efficient <span className="text-green-700">Post-Harvest</span>{" "}
              </span>
              <span className="md:block">
                Management and <span className="text-green-700">Market Linkages</span>
              </span>
            </h1>

            {/* Heading ke neeche patli green line */}
            <span
              className="mt-5 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-500 lg:mt-4 xl:mt-6 xl:w-24"
              aria-hidden="true"
            />

            <p className="mt-7 max-w-lg border-l-4 border-green-600 pl-4 text-left text-base leading-relaxed text-gray-800 sm:text-justify sm:text-lg lg:mt-6 lg:pl-3 lg:text-sm xl:mt-8 xl:pl-4 xl:text-base 2xl:text-lg">
              A technology-enabled platform facilitating connections between farmers, FPOs, traders, processors and
              institutional buyers for efficient agricultural commodity trading and market access.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 lg:mt-7 xl:mt-10">
              <a
                href="#businesses"
                className="inline-flex items-center gap-2 rounded-full bg-green-800 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-green-900/25 transition hover:-translate-y-0.5 hover:bg-green-900 sm:text-base lg:px-5 lg:py-2 lg:text-sm xl:px-6 xl:py-3 xl:text-base"
              >
                Explore Our Solutions
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border-2 border-green-800 bg-white px-6 py-3 text-sm font-semibold text-green-800 transition hover:-translate-y-0.5 hover:bg-green-50 sm:text-base lg:px-5 lg:py-2 lg:text-sm xl:px-6 xl:py-3 xl:text-base"
              >
                Partner With Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}