
import { Eye, Target } from "lucide-react";

const VALUES = [
  {
    icon: Eye,
    title: "Our Vision",
    text: "To transform Indian agriculture through innovative technology, sustainable practices, and digital solutions, empowering the Indian farmer community to be resilient, profitable, and future-ready.",
    variant: "vision",
  },
  {
    icon: Target,
    title: "Our Mission",
    text: "To empower Indian farmers with cutting-edge technology and innovative solutions, building a sustainable agricultural ecosystem that enhances productivity, optimizes resource efficiency, improves market access, and drives long-term income growth, especially for small and marginal farmers.",
    variant: "mission",
  },
];

export default function MissionVision() {
  return (
    <section
      id="mission-vision"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#e8f3e8] via-[#f5f8ed] to-[#dcefe2] py-10 sm:py-12 lg:py-14"
    >
      {/* Background Green Glow */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-green-300/20 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-200/20 blur-[100px]" />

      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 xl:px-10">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-3 bg-gradient-to-r from-green-950 via-green-800 to-green-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            Our Vision & Mission
          </h2>

          <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-gradient-to-r from-green-800 to-green-400" />
        </div>

        {/* Vision & Mission Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-7">

          {VALUES.map(({ icon: Icon, title, text, variant }) => {
            const isVision = variant === "vision";

            return (
              <article
                key={title}
                className={`group relative overflow-hidden rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7 lg:p-8 ${
                  isVision
                    ? "border-green-900 bg-gradient-to-br from-green-950 via-green-900 to-green-800 text-white"
                    : "border-green-900 bg-gradient-to-br from-green-950 via-green-900 to-green-800 text-white hover:border-green-700"
                }`}
              >

                {/* Decorative Circle */}
                <div
                  className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${
                    isVision ? "bg-white/5" : "bg-white/5"
                  }`}
                />

                <div className="relative z-10">

                  {/* Gradient Icon Background */}
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-sm ring-1 transition-transform duration-300 group-hover:scale-110 ${
                      isVision
                        ? "bg-gradient-to-br from-green-400/30 via-emerald-300/20 to-lime-200/20 text-green-100 ring-white/20"
                        : "bg-gradient-to-br from-green-400/30 via-emerald-300/20 to-lime-200/20 text-green-100 ring-white/20"
                    }`}
                  >
                    <Icon size={24} strokeWidth={1.7} />
                  </span>

                  {/* Title */}
                  <h3
                    className={`mt-4 text-xl font-bold tracking-tight sm:text-2xl ${
                      isVision ? "text-white" : "text-white"
                    }`}
                  >
                    {title}
                  </h3>

                  {/* Accent Line */}
                  <span
                    className={`mt-2 block h-1 w-10 rounded-full ${
                      isVision ? "bg-green-300" : "bg-green-300"
                    }`}
                  />

                  {/* Description */}
                  <p
                    className={`mt-4 text-sm leading-7 sm:text-[15px] ${
                      isVision ? "text-green-50/90" : "text-green-50/90"
                    }`}
                  >
                    {text}
                  </p>

                </div>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
