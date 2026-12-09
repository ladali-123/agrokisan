
import { Sprout, ShieldCheck, Lightbulb, Award, Handshake } from "lucide-react";
import about from "../assets/about.png";

const PARAGRAPHS = [
  "AgroKisan is an emerging Agri-Tech startup committed to transforming the agricultural value chain through technology-driven solutions, efficient supply chain management and market-oriented innovations.",

  "We work at the intersection of agriculture, technology and commerce, developing solutions that connect farmers, Farmer Producer Organizations (FPOs), traders, processors, agribusiness enterprises and corporate buyers through an integrated agricultural ecosystem.",

  "Our primary focus is on strengthening the post-harvest agricultural value chain by facilitating efficient procurement, aggregation, quality management, processing, value addition and market linkages. Through our digital initiatives and on-ground operations, we aim to make agricultural supply chains more transparent, accessible, efficient and commercially sustainable.",

  "Alongside our Agri-Tech initiatives, we promote modern agricultural practices, including soil-less farming techniques, and work towards strengthening the Makhana post-harvest value chain.",
];

const VALUES = [
  {
    title: "Farmer-Centric Approach",
    description:
      "Empowering farmers and FPOs through better market access and livelihood opportunities.",
    icon: Sprout,
  },
  {
    title: "Integrity & Trust",
    description:
      "Building lasting relationships through transparency, honesty and accountability.",
    icon: ShieldCheck,
  },
  {
    title: "Innovation & Technology",
    description:
      "Driving agricultural transformation through practical digital solutions.",
    icon: Lightbulb,
  },
  {
    title: "Excellence & Quality",
    description:
      "Delivering quality products, reliable services and continuous improvement.",
    icon: Award,
  },
  {
    title: "Collaboration & Partnership",
    description:
      "Creating impact through strong partnerships across the agricultural value chain.",
    icon: Handshake,
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-[89px] overflow-hidden bg-white">
      {/* ABOUT AGROKISAN */}
      <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-6 py-16 sm:px-14 lg:grid-cols-2 lg:gap-24 lg:px-24 lg:py-20 xl:px-32 2xl:px-40">
        {/* LEFT CONTENT */}
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            Who We Are
          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-green-950 sm:text-4xl">
            About AgroKisan
          </h2>

          <span className="mt-4 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-lime-500" />

          <div className="mt-7 space-y-5 text-justify text-base leading-8 text-gray-700 sm:text-[17px]">
            {PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE WITH FLOAT ANIMATION */}
        <div className="lg:ml-auto lg:w-full lg:max-w-[550px]">
          <div className="about-float relative">
            <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-bl-[35px] border-b-4 border-l-4 border-lime-500/70" />

            <img
              src={about}
              alt="AgroKisan Agriculture"
              className="relative aspect-[16/11] w-full rounded-[24px] border-[6px] border-white object-cover shadow-2xl shadow-green-900/20 sm:rounded-[32px]"
            />

            <div className="absolute -right-3 -top-3 h-20 w-20 rounded-tr-[25px] border-r-4 border-t-4 border-green-700/70" />
          </div>
        </div>
      </div>

      {/* OUR VALUES */}
      <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-amber-700/[0.05]" />

        <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border-[35px] border-orange-600/[0.05]" />

        <div className="relative mx-auto max-w-[1600px] px-6 py-12 sm:px-14 lg:px-24 lg:py-14 xl:px-32 2xl:px-40">
          {/* SECTION HEADING */}
          <div className="mb-9">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-green-700">
              What Drives Us
            </p>

            <h2 className="text-3xl font-bold text-green-900 sm:text-4xl">
              Our Values
            </h2>

            <span className="mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-green-600 to-lime-500" />

            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              The principles that guide our work, shape our partnerships and
              drive us towards a stronger agricultural ecosystem.
            </p>
          </div>

          {/* VALUE CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
            {VALUES.map((value, i) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-green-700/30 bg-gradient-to-br from-green-800 to-green-950 p-6 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-green-900/20 ${
                    i < 3
                      ? "lg:col-span-2"
                      : i === 3
                        ? "lg:col-span-2 lg:col-start-2"
                        : "lg:col-span-2 lg:col-start-4"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-lime-300/15 text-lime-300 transition-all duration-300 group-hover:bg-lime-300 group-hover:text-green-950">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </div>

                    <span className="text-2xl font-bold text-white/20">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">
                    {value.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-green-100/85">
                    {value.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-lime-400 transition-all duration-300 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* IMAGE FLOAT ANIMATION */}
      <style>{`
        .about-float {
          animation: aboutFloat 5s ease-in-out infinite;
        }

        @keyframes aboutFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-9px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
