
import head from "../assets/head.jpeg";

export default function FounderSection() {
  return (
    <section className="bg-white px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1300px]">

        <div className="group relative isolate overflow-hidden rounded-3xl border border-green-100 bg-gradient-to-br from-green-950 via-green-900 to-green-800 shadow-xl">

          {/* Animated Background Effects */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-green-400/20 blur-[90px] transition-all duration-1000 group-hover:scale-125 group-hover:bg-green-300/30" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-lime-400/10 blur-[80px]" />

          {/* Moving Light Effect */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-[1800ms] group-hover:translate-x-full" />

          <div className="relative grid items-center gap-12 px-8 py-12 sm:px-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-20 lg:py-16">

            {/* Founder Content */}
            <div className="relative z-10">

              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                About Founder
              </h2>

              <div className="mt-4 h-1 w-16 rounded-full bg-lime-400" />

              <h3 className="mt-7 text-xl font-semibold text-green-200 sm:text-2xl">
                Pintu Kumar
              </h3>

              <p className="mt-5 max-w-2xl text-justify text-sm leading-8 text-green-50/85 sm:text-base">
                Pintu Kumar has spent several years working at the intersection
                of agriculture, rural development, entrepreneurship, and
                technology. His close engagement with farming communities,
                FPOs, and agribusiness stakeholders has shaped his understanding
                of agricultural challenges and market opportunities, driving
                his vision to build AgroKisan as a technology-enabled platform
                for transforming agricultural supply chains and empowering
                farmers.
              </p>

            </div>

            {/* Founder Image */}
            <div className="relative mx-auto w-full max-w-[340px] lg:ml-auto">

              <div className="absolute -inset-3 rounded-3xl border border-green-300/20 transition-transform duration-700 group-hover:rotate-3" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/20 bg-green-800 shadow-2xl">

                <img
                  src={head}
                  alt="Pintu Kumar - Founder of AgroKisan"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green-950/80 to-transparent px-5 pb-5 pt-16">
                  <p className="text-lg font-bold text-white">
                    Pintu Kumar
                  </p>
                  <p className="mt-1 text-sm text-green-200">
                    Founder, AgroKisan
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
