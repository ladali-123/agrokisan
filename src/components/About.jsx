import about from "../assets/about.png";

const PARAGRAPHS = [
  "AgroKisan is an emerging agriculture-focused enterprise committed to bringing innovation and technology into agriculture. Our primary areas of work include Agri-Tech and Post-Harvest Management, with a special focus on Makhana.",
  "We believe that agriculture needs more than traditional farming practices. It requires technology, innovation, efficient resource management and better post-harvest solutions to create sustainable opportunities for farmers and agricultural businesses.",
  "Through our Agri-Tech initiatives, we aim to promote modern agricultural approaches, including soil-less farming techniques, and support improved crop production. Alongside this, our work in Makhana post-harvest management focuses on strengthening the value chain of this important agricultural product.",
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-[89px] overflow-hidden bg-gradient-to-b from-white via-green-50/60 to-white"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-14 sm:px-8 lg:grid-cols-2 lg:gap-16 
      lg:py-18 xl:px-12">
        {/* Left: text */}
        <div className="max-w-xl">
          

          <h2 className="mt-4 bg-gradient-to-r from-green-900 via-green-800 to-green-600 
          bg-clip-text text-4xl font-bold leading-tight tracking-tight text-transparent sm:text-4xl">
            About AgroKisan
          </h2>
          <span className="mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" aria-hidden="true" />

          <div className="mt-6 space-y-4 text-justify text-base leading-relaxed text-gray-900 sm:text-[17px]">
            {PARAGRAPHS.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-800 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-green-900/20 transition hover:-translate-y-0.5 hover:bg-green-900 sm:text-base"
          >
            Contact Us
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        {/* Right: hilti hui image */}
        <div className="lg:ml-auto lg:w-full lg:max-w-[620px]">
          <div className="float-img">
            <img
              src={about}
              alt="Young plant growing from soil, representing sustainable agriculture"
              className="aspect-[16/10] w-full rounded-[28px] border-4 border-white object-cover shadow-2xl shadow-green-900/25 sm:rounded-[40px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}