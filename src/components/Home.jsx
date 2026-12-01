import hero from "../assets/hero.png";
import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";

// Leaf cut: do opposite corners bade gol, baaki do halke gol
const LEAF =
  "rounded-tl-[56px] rounded-br-[56px] rounded-tr-[10px] rounded-bl-[10px] sm:rounded-tl-[72px] sm:rounded-br-[72px] lg:rounded-tl-[96px] lg:rounded-br-[96px] xl:rounded-tl-[110px] xl:rounded-br-[110px]";

export default function Hero() {
  return (
    // 89px = navbar (86px) + border (3px). 40px = height thodi kam karne ke liye
    <section id="home" className="relative isolate flex min-h-[calc(100dvh-89px-40px)] items-center overflow-hidden">
      {/* Main background image: poori asli, koi overlay ya opacity kam nahi */}
      <img
        src={hero}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-100"
      />

      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-8 px-6 py-8 sm:px-8 lg:grid-cols-2 lg:gap-10 xl:px-12">
        {/* Left: heading + buttons */}
        <div className="max-w-2xl">
          <h1 className="font-bold leading-tight tracking-tight text-green-900">
            <span className="block text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">
              Transforming Agriculture Through Technology,
            </span>
            <span className="mt-3 block text-xl font-semibold sm:text-2xl lg:text-3xl xl:text-4xl">
              Strengthening Value Chains Through{" "}
              <span className="relative inline-block text-green-700">
                Innovation.
                <svg
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-2.5 w-full text-green-700"
                  aria-hidden="true"
                >
                  <path d="M2 8 Q50 1 100 6 T198 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h1>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#businesses"
              className="inline-flex items-center gap-2 rounded-full bg-green-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-900 sm:text-base"
            >
              Explore Our Businesses
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#about"
              className="inline-flex items-center rounded-full border-2 border-green-800 bg-white px-6 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-50 sm:text-base"
            >
              About AgroKisan
            </a>
          </div>
        </div>

        {/* Right: leaf images, neeche aur right me (farmer ka chehra khula rahe) */}
        <div className="ml-auto grid w-full max-w-[380px] grid-cols-2 items-start sm:max-w-[460px] lg:max-w-[520px] lg:translate-x-4 lg:translate-y-24 xl:max-w-[620px] xl:translate-x-6 xl:translate-y-28">
          <img
            src={hero1}
            alt="AgroKisan farming"
            className={`aspect-[4/3] w-full border-[3px] border-white object-cover shadow-xl ${LEAF}`}
          />
          <img
            src={hero2}
            alt="Makhana"
            className={`-ml-4 mt-8 aspect-[4/3] w-[108%] border-[3px] border-white object-cover shadow-xl sm:-ml-6 sm:mt-10 lg:mt-12 ${LEAF}`}
          />
        </div>
      </div>
    </section>
  );
}