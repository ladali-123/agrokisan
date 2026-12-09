import {
  Sprout,
  Tractor,
  Truck,
  Users,
  Warehouse,
  TrendingUp,
} from "lucide-react";

import harvest1 from "../assets/harvest1.png";
import harvest2 from "../assets/harvest2.png";
import harvest3 from "../assets/harvest3.png";

const SOLUTIONS = [
  {
    number: "01",
    title: "Digital Procurement & Aggregation",
    icon: Sprout,
    description:
      "Making trade, aggregation and procurement easier through technology-enabled workflows and transparent digital platforms. We facilitate direct engagement between farmers, FPOs and buyers, ensuring efficient agricultural sourcing.",
  },
  {
    number: "02",
    title: "Digital Marketplace & Market Linkages",
    icon: TrendingUp,
    description:
      "Connecting farmers, FPOs, traders, processors and buyers through technology-enabled marketplaces. Our platform facilitates transparent transactions, quality-based sourcing, market discovery and business opportunities.",
  },
  {
    number: "03",
    title: "Commodity Trading & Supply Chain Management",
    icon: Users,
    description:
      "Facilitating efficient trade and management of agricultural commodities through organized sourcing, handling, coordination and reliable supply chain operations across the agricultural ecosystem.",
  },
  {
    number: "04",
    title: "Warehousing & Logistics Coordination",
    icon: Warehouse,
    description:
      "Strengthening post-harvest handling, storage, transportation and logistics through coordinated operations, helping maintain product quality and improve supply chain efficiency.",
  },
  {
    number: "05",
    title: "Post-Harvest Processing & Value Addition",
    icon: Tractor,
    description:
      "Supporting agricultural processing, grading, sorting, cleaning and value addition to improve product quality, reduce post-harvest losses and create better market opportunities for agricultural commodities.",
  },
  {
    number: "06",
    title: "Market Intelligence & Business Linkages",
    icon: Truck,
    description:
      "Providing market insights, business connections and reliable market information to support informed decisions, strengthen trade relationships and improve market access for agricultural stakeholders.",
  },
];

const IMAGES = [
  {
    src: harvest1,
    title: "Farmer Engagement",
    description: "Connecting farmers with better opportunities.",
    number: "01",
  },
  {
    src: harvest2,
    title: "Agricultural Production",
    description: "Strengthening traditional agricultural value chains.",
    number: "02",
  },
  {
    src: harvest3,
    title: "Storage & Transportation",
    description: "Supporting efficient post-harvest movement.",
    number: "03",
  },
];

export default function PostHarvest() {
  return (
    <main className="overflow-hidden bg-[#f7faf5] text-gray-800">
      {/* ================= HERO (compact, 2 columns) ================= */}
      <section className="relative overflow-hidden bg-[#123d27]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-green-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:px-16 lg:py-12 xl:px-20">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-1.5 text-xs font-semibold tracking-[2px] text-lime-200">
              <Sprout size={14} />
              AGRICULTURAL SOLUTIONS
            </div>

           <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl whitespace-nowrap">
  Post Harvest{" "}
  <span className="text-lime-300">Value Chain</span>
</h1>

            <div className="mt-4 h-1 w-16 rounded-full bg-lime-400" />

            <h2 className="mt-4 text-base font-semibold text-white sm:text-lg">
              Creating Seamless Connections Across the Agricultural Value Chain
            </h2>
          </div>

          {/* Right */}
          <div className="space-y-3 border-l-0 text-sm leading-7 text-justify text-green-100 lg:border-l lg:border-white/15 lg:pl-10">
            <p>
              AgroKisan focuses on strengthening the agricultural value chain
              through technology-driven solutions, efficient procurement,
              aggregation and organized market linkages. We work towards
              improving coordination between farmers, FPOs, traders, processors
              and buyers.
            </p>
            <p>
              By combining digital infrastructure, market intelligence and
              reliable operational support, we aim to improve agricultural trade
              and create efficient connections across the value chain.
            </p>
            <p>
              Our solutions facilitate better connectivity, improved commodity
              movement, efficient post-harvest management and greater
              opportunities for agricultural businesses.
            </p>
          </div>
        </div>
      </section>

      {/* ================= IMAGE SHOWCASE (equal size) ================= */}
      <section className="mx-auto max-w-[1320px] px-6 py-12 sm:px-10 lg:px-16 xl:px-20">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[3px] text-green-700">
              FROM FARM TO MARKET
            </p>
            <h2 className="mt-2 text-2xl font-bold text-green-950 sm:text-3xl">
              Strengthening Every Step
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-gray-500">
            Building stronger connections across agricultural production,
            post-harvest handling and market distribution.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {IMAGES.map((item) => (
            <article
              key={item.number}
              className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-green-900/90 px-3 py-1 text-xs font-bold tracking-widest text-lime-300">
                  {item.number}
                </span>
              </div>

              <div className="border-t-4 border-green-800 p-5">
                <h3 className="text-lg font-bold text-green-950">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= KEY SOLUTIONS ================= */}
      <section className="bg-[#edf3e9] py-14">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold tracking-[3px] text-green-700">
              WHAT WE DO
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-950 sm:text-4xl">
              Our Key Solutions
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-green-700" />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative overflow-hidden rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-green-50 transition group-hover:bg-lime-100" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-900 text-lime-300 transition group-hover:bg-lime-400 group-hover:text-green-950">
                      <Icon size={23} />
                    </div>
                    <span className="text-3xl font-bold text-green-100 transition group-hover:text-green-200">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-lg font-bold leading-snug text-green-950">
                    {item.title}
                  </h3>

                  <div className="mt-3 h-0.5 w-10 rounded-full bg-lime-500 transition-all group-hover:w-16" />

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= BOTTOM BANNER ================= */}
      <section className="mx-auto max-w-[1320px] px-6 py-12 sm:px-10 lg:px-16 xl:px-20">
        <div className="relative overflow-hidden rounded-2xl bg-green-950">
          <img
            src={harvest3}
            alt="Agricultural commodity transportation"
            loading="lazy"
            className="h-[200px] w-full object-cover opacity-40 sm:h-[240px]"
          />

          <div className="absolute inset-0 flex flex-col justify-center bg-gradient-to-r from-green-950/90 via-green-950/60 to-transparent px-7 sm:px-12">
            <p className="text-xs font-bold tracking-[3px] text-lime-300">
              AGROKISAN
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl">
              Connecting Agricultural Production with Better Market Opportunities
            </h2>
          </div>
        </div>
      </section>
    </main>
  );
}