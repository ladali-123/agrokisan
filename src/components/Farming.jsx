
import {
  Sprout,
  Droplets,
  Leaf,
  TrendingUp,
  Users,
  CheckCircle2,
  Phone,
  Tractor,
  Sun,
  FlaskConical,
} from "lucide-react";

import farmer1 from "../assets/farmer1.png";
import farmer2 from "../assets/farmer2.png";
import farmer3 from "../assets/farmer3.png";
import farmer4 from "../assets/farmer4.png";
import farmer5 from "../assets/farmer5.png";
import farmer6 from "../assets/farmer6.png";

// ================= IMAGE DATA =================

const FODDER_IMAGES = [
  {
    src: farmer4,
    title: "Hydroponic Green Fodder",
    description: "Fresh green fodder grown in nutrient-rich trays.",
    number: "01",
  },
  {
    src: farmer5,
    title: "Automated Fodder Units",
    description: "Organized multi-layer fodder production systems.",
    number: "02",
  },
  {
    src: farmer6,
    title: "Fodder Production System",
    description: "Efficient irrigation and green fodder cultivation.",
    number: "03",
  },
];

const AEROPONIC_IMAGES = [
  {
    src: farmer1,
    title: "Aeroponic Vertical Farming",
    description: "Modern vertical farming with soil-less cultivation.",
    number: "01",
  },
  {
    src: farmer2,
    title: "Indoor Aeroponic Farm",
    description: "Controlled environment for efficient crop production.",
    number: "02",
  },
  {
    src: farmer3,
    title: "Advanced Aeroponic Systems",
    description: "Space-efficient farming with automated systems.",
    number: "03",
  },
];

// ================= HYDROPONIC DATA =================

const FODDER_SOLUTIONS = [
  "Unit planning based on herd size",
  "Complete system design & installation",
  "Automated irrigation & climate control",
  "Training on operation & maintenance",
  "Reliable after-sales technical support",
];

const FODDER_BENEFITS = [
  {
    icon: Sprout,
    text: "Fresh green fodder in just 7–10 days",
    bold: true,
  },
  {
    icon: Droplets,
    text: "Up to 90% water saving",
    bold: true,
  },
  {
    icon: TrendingUp,
    text: "Reduced feed cost",
  },
  {
    icon: Leaf,
    text: "Improved animal health & milk yield",
  },
  {
    icon: Sun,
    text: "Year-round, weather-independent production",
  },
  {
    icon: Tractor,
    text: "Minimal land and labor requirement",
  },
];

const FODDER_SUITABLE = [
  "Dairy farms & commercial dairies",
  "Gaushalas & livestock farms",
  "Farmer Producer Organizations (FPOs)",
  "Veterinary & research institutions",
  "Government & CSR projects",
];

const FODDER_CHOOSE = [
  "Proven and scalable technology",
  "Custom-built units (small to large capacity)",
  "Energy-efficient and low maintenance",
  "Farmer-friendly design & training support",
];

// ================= AEROPONIC DATA =================

const AEROPONIC_SOLUTIONS = [
  "Customized farm planning & design",
  "Complete aeroponic system installation",
  "Automation & climate control integration",
  "Crop training & operational support",
  "Reliable after-sales service",
];

const AEROPONIC_BENEFITS = [
  {
    icon: Sprout,
    text: "30–50% faster plant growth",
    bold: true,
  },
  {
    icon: Droplets,
    text: "Up to 95% water savings",
    bold: true,
  },
  {
    icon: TrendingUp,
    text: "Higher yield per square foot",
  },
  {
    icon: FlaskIcon,
    text: "Minimal pesticide use",
  },
  {
    icon: Sun,
    text: "Year-round production",
  },
];

function FlaskIcon({ size = 20 }) {
  return <FlaskConical size={size} />;
}

const AEROPONIC_IDEAL = [
  "Agripreneurs",
  "Commercial Growers",
  "Urban & Vertical Farms",
  "Hotels & Institutions",
  "Research Centers",
];

const AEROPONIC_CHOOSE = [
  "Proven aeroponic technology",
  "Scalable & future-ready systems",
  "Expert technical support",
  "Sustainable & profitable farming model",
];

// ================= REUSABLE COMPONENTS =================

function ImageGallery({ images }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((item) => (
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

            <span className="absolute left-3 top-3 rounded-full bg-green-950/90 px-3 py-1 text-xs font-bold tracking-widest text-lime-300">
              {item.number}
            </span>
          </div>

          <div className="border-t-4 border-green-800 p-5">
            <h3 className="text-base font-bold text-green-950">
              {item.title}
            </h3>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              {item.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

function SectionHeading({ label, title }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold tracking-[3px] text-green-700">
        {label}
      </p>

      <h2 className="mt-2 text-2xl font-bold leading-tight text-green-950 sm:text-3xl">
        {title}
      </h2>

      <div className="mt-4 h-1 w-16 rounded-full bg-lime-500" />
    </div>
  );
}

function InfoList({ items, icon: Icon = CheckCircle2 }) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-3 text-sm leading-6 text-gray-700"
        >
          <Icon
            size={18}
            className="mt-0.5 shrink-0 text-green-700"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function BenefitList({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="flex items-center gap-3 rounded-xl border border-green-100 bg-white p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700">
              <Icon size={21} />
            </div>

            <p className="text-sm leading-6 text-gray-700">
              {item.bold ? (
                <strong>{item.text}</strong>
              ) : (
                item.text
              )}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function ContactBanner({ title, description, image }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-green-950">
      <img
        src={image}
        alt="AgroKisan farming solutions"
        loading="lazy"
        className="h-[220px] w-full object-cover opacity-40 sm:h-[250px]"
      />

      <div className="absolute inset-0 flex flex-col justify-center bg-gradient-to-r from-green-950/95 via-green-950/75 to-transparent px-6 sm:px-12">
        <h3 className="max-w-2xl text-2xl font-bold text-white sm:text-3xl">
          {title}
        </h3>

        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-green-100">
            {description}
          </p>
        )}

        <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-lime-300">
          <Phone size={17} />
          Contact us today to install your farming unit.
        </p>
      </div>
    </div>
  );
}

// ================= MAIN PAGE =================

export default function Farming() {
  return (
    <main className="overflow-hidden bg-[#f7faf5] text-gray-800">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-[#123d27]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />

        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-green-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:px-16 lg:py-16 xl:px-20">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-1.5 text-xs font-semibold tracking-[2px] text-lime-200">
              <Sprout size={15} />
              AGRICULTURAL SOLUTIONS
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Precision Farming{" "}
              <span className="text-lime-300">
                Solutions
              </span>
            </h1>

            <div className="mt-5 h-1 w-16 rounded-full bg-lime-400" />

            <h2 className="mt-5 text-base font-semibold leading-7 text-white sm:text-lg">
              Smart Farming. Better Growth. Sustainable Future.
            </h2>
          </div>

          <div className="space-y-4 border-l-0 text-sm leading-7 text-justify text-green-100 lg:border-l lg:border-white/15 lg:pl-10">
            <p>
              AgroKisan provides advanced precision farming solutions
              focused on modern agricultural practices and efficient
              resource utilization.
            </p>

            <p>
              Our solutions include hydroponic fodder production and
              aeroponic farming systems designed to support efficient
              cultivation, better resource management and sustainable
              agricultural production.
            </p>
          </div>
        </div>
      </section>

      {/* ================= HYDROPONIC FODDER ================= */}

      <section className="mx-auto max-w-[1320px] px-6 py-14 sm:px-10 lg:px-16 xl:px-20">

        <SectionHeading
          label="PRECISION FARMING SOLUTIONS · 01"
          title="Hydroponic Fodder Production Solutions"
        />

        {/* Introduction */}

        <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-xl font-bold text-green-950">
            What is Hydroponic Fodder?
          </h3>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            Hydroponic fodder is grown without soil using 90% less
            water and land. Crops like <strong>maize, barley, wheat,
            and oats</strong> are cultivated in trays and harvested
            within <strong>7–10 days</strong>, providing fresh,
            highly digestible feed for livestock.
          </p>
        </div>

        {/* Fodder Images */}

        <div className="mt-10">
          <SectionHeading
            label="OUR FODDER SYSTEMS"
            title="Hydroponic Green Fodder Units"
          />

          <ImageGallery images={FODDER_IMAGES} />
        </div>

        {/* Solutions & Benefits */}

        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-green-950">
              Our Turnkey Solutions
            </h3>

            <InfoList items={FODDER_SOLUTIONS} />
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-green-950">
              Key Benefits
            </h3>

            <BenefitList items={FODDER_BENEFITS} />
          </div>

        </div>

        {/* Suitable For & Why Choose */}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl bg-[#edf3e9] p-6 sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-green-950">
              Suitable For
            </h3>

            <InfoList
              items={FODDER_SUITABLE}
              icon={Users}
            />
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-green-950">
              Why Choose Our Hydroponic Fodder Units?
            </h3>

            <InfoList items={FODDER_CHOOSE} />
          </div>

        </div>

        {/* Fodder CTA */}

        <div className="mt-10">
          <ContactBanner
            title="Feed Smart. Grow Profits."
            description="Hydroponic fodder units help farmers achieve consistent fodder supply, lower feeding costs, and higher dairy productivity—making livestock farming more sustainable and profitable."
            image={farmer6}
          />
        </div>

      </section>

      {/* ================= AEROPONIC FARMING ================= */}

      <section className="bg-[#edf3e9] py-14">

        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16 xl:px-20">

          <SectionHeading
            label="PRECISION FARMING SOLUTIONS · 02"
            title="Aeroponic Farming Solutions"
          />

          {/* Introduction */}

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-bold text-green-950">
              What is Aeroponic Farming?
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Aeroponic farming is a soil-less cultivation method
              where plant roots grow in air and receive nutrients
              through a fine mist—resulting in faster growth,
              higher yields, and superior crop quality.
            </p>
          </div>

          {/* Aeroponic Images */}

          <div className="mt-10">
            <SectionHeading
              label="MODERN CULTIVATION"
              title="Advanced Aeroponic Farming Systems"
            />

            <ImageGallery images={AEROPONIC_IMAGES} />
          </div>

          {/* Solutions & Benefits */}

          <div className="mt-12 grid gap-6 lg:grid-cols-2">

            <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-green-950">
                Our Solutions
              </h3>

              <InfoList items={AEROPONIC_SOLUTIONS} />
            </div>

            <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-green-950">
                Key Benefits
              </h3>

              <BenefitList items={AEROPONIC_BENEFITS} />
            </div>

          </div>

          {/* Ideal For & Why Choose */}

          <div className="mt-8 grid gap-6 lg:grid-cols-2">

            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-green-950">
                Ideal For
              </h3>

              <div className="flex flex-wrap gap-2">
                {AEROPONIC_IDEAL.map((item, index) => (
                  <span
                    key={index}
                    className="rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-green-950">
                Why Choose Us?
              </h3>

              <InfoList items={AEROPONIC_CHOOSE} />
            </div>

          </div>

          {/* Aeroponic CTA */}

          <div className="mt-10">
            <ContactBanner
              title="Grow Smart. Grow Sustainably."
              image={farmer3}
            />
          </div>

        </div>
      </section>

    </main>
  );
}
