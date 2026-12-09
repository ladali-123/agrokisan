
import { Link } from "react-router-dom";
import {
  Check,
  ArrowRight,
  Leaf,
  Sparkles,
  PackageCheck,
  Sprout,
} from "lucide-react";

import brand1 from "../assets/brand1.jpg";
import brand2 from "../assets/brand2.jpg";
import brand3 from "../assets/brand3.png";
import brand4 from "../assets/brand4.jpeg";
import brand6 from "../assets/brand6.jpeg";
import brand8 from "../assets/brand8.png";
import brand9 from "../assets/brand9.png";

const PRODUCTS = [
  {
    id: "raw-makhana",
    title: "Raw Makhana",
    subtitle: "Pure. Natural. Versatile.",
    intro: [
      "Discover premium-quality raw makhana, carefully sourced and selected to deliver natural taste, freshness and quality.",
      "Our raw makhana is ideal for health-conscious consumers, households, retailers, wholesalers and food businesses.",
    ],
    points: [
      "Premium-quality selected makhana.",
      "Naturally light and versatile food ingredient.",
      "Suitable for roasting and home preparation.",
      "Ideal for healthy snacking and everyday consumption.",
      "Available for retail, wholesale and bulk requirements.",
    ],
    idealFor:
      "Households, retailers, wholesalers, food processors and institutional buyers.",
    image: brand1,
    number: "01",
  },
  {
    id: "flavoured-makhana",
    title: "Flavoured Makhana",
    subtitle: "Crunchy. Delicious. Full of Flavour.",
    intro: [
      "Experience the perfect combination of taste, crunch and convenience with AgroKisan Naturals Flavoured Makhana.",
      "Our flavoured makhana range transforms traditional fox nuts into delicious ready-to-eat snacks with exciting flavours.",
    ],
    points: [
      "Delicious range of exciting flavours.",
      "Crunchy and ready-to-eat snacks.",
      "Convenient packaging for everyday consumption.",
      "Carefully selected makhana as the base ingredient.",
      "Suitable for home, office and on-the-go snacking.",
    ],
    image: brand3,
    number: "02",
  },
];

const FLAVOURS = [
  ["Peri Peri", "A bold blend of spicy and tangy flavours."],
  ["Mac and Cheese", "A rich and creamy cheesy delight."],
  ["Pudina", "A refreshing minty savoury experience."],
  ["Cream & Onion", "A smooth blend of cream and onion."],
  ["Chatpata Masala", "A zesty combination of Indian spices."],
  ["Salt & Pepper", "A classic combination of balanced flavours."],
  ["Sweet Chilli", "A fusion of mild sweetness and spice."],
];

const REASONS = [
  ["Quality Sourcing", "Quality makhana sourced from established production regions."],
  ["Careful Selection", "Focus on product quality, grading and consistency."],
  ["Innovative Products", "Traditional agricultural products with modern food preferences."],
  ["Consumer-Centric Packaging", "Convenient packaging for modern consumers."],
  ["Value Chain Support", "Creating greater market opportunities for makhana producers."],
];

const GALLERY = [
  { src: brand1, alt: "AgroKisan Naturals Pudina Flavoured Makhana" },
  { src: brand4, alt: "AgroKisan Naturals Cream and Onion Makhana" },
  { src: brand6, alt: "AgroKisan Naturals Tangy Cheese Makhana" },
  { src: brand3, alt: "AgroKisan Naturals Sweet Chilli Makhana" },
];

const POSTERS = [
  { src: brand2, alt: "AgroKisan Naturals product poster" },
  { src: brand8, alt: "AgroKisan Naturals product range" },
];

const H3 = "text-2xl font-bold text-green-950 sm:text-3xl";

export default function Brand() {
  return (
    <section id="brand" className="scroll-mt-[89px] bg-[#f8faf5]">

      {/* ================= HERO ================= */}
      <div className="relative overflow-hidden bg-[#123d27]">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-green-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-6 py-9 sm:px-10 md:grid-cols-[1.1fr_0.9fr] md:py-11 lg:px-16 xl:px-20">

          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-1.5">
              <Leaf size={14} className="text-lime-300" />
              <span className="text-xs font-semibold tracking-[2px] text-lime-200">
                AGROKISAN NATURALS
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[46px]">
              The Goodness of
              <span className="block text-lime-300">
                Makhana, Naturally.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-green-100 sm:text-base">
              Bringing together traditional goodness, carefully selected
              ingredients and exciting flavours to create a delightful
              makhana experience.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-5 text-xs font-medium text-lime-100 md:justify-start">
              <span className="flex items-center gap-2">
                <Sprout size={16} className="text-lime-300" />
                Natural Goodness
              </span>

              <span className="flex items-center gap-2">
                <Sparkles size={16} className="text-lime-300" />
                Exciting Flavours
              </span>

              <span className="flex items-center gap-2">
                <PackageCheck size={16} className="text-lime-300" />
                Quality Selection
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[300px] md:max-w-[330px]">
            <div className="absolute inset-5 rounded-full bg-lime-300/20 blur-3xl" />

            <img
              src={brand3}
              alt="AgroKisan Naturals Flavoured Makhana"
              className="relative aspect-[4/4.2] w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
            />
          </div>

        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="mx-auto max-w-[1320px] px-6 py-12 sm:px-10 lg:px-16 xl:px-20">

        {/* ================= PRODUCTS ================= */}
        <div className="mb-8 text-center">
          <p className="text-xs font-bold tracking-[3px] text-green-700">
            OUR COLLECTION
          </p>

          <h2 className={`${H3} mt-2`}>
            Discover Our Products
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
            Explore our range of carefully selected makhana products,
            bringing quality and taste together.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="group scroll-mt-[100px] overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="grid h-full sm:grid-cols-[0.85fr_1.15fr]">

                {/* PRODUCT IMAGE */}
                <div className="relative min-h-[300px] overflow-hidden bg-[#edf3e9] sm:min-h-full">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-contain p-4 transition duration-500 group-hover:scale-[1.03]"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-green-900 shadow">
                    COLLECTION {p.number}
                  </span>
                </div>

                {/* PRODUCT DETAILS */}
                <div className="p-5 sm:p-6 lg:p-7">
                  <p className="text-xs font-semibold tracking-widest text-green-700">
                    AGROKISAN NATURALS
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-green-950">
                    {p.title}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-green-700">
                    {p.subtitle}
                  </p>

                  {p.intro.map((t) => (
                    <p
                      key={t}
                      className="mt-3 text-sm leading-6 text-gray-600"
                    >
                      {t}
                    </p>
                  ))}

                  <ul className="mt-4 space-y-2">
                    {p.points.map((t) => (
                      <li
                        key={t}
                        className="flex items-start gap-2 text-xs leading-5 text-gray-700"
                      >
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-green-700"
                        />
                        {t}
                      </li>
                    ))}
                  </ul>

                  {p.idealFor && (
                    <p className="mt-4 rounded-lg bg-green-50 p-3 text-xs leading-5 text-gray-700">
                      <strong className="text-green-900">
                        Ideal For:
                      </strong>{" "}
                      {p.idealFor}
                    </p>
                  )}
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* ================= FLAVOUR RANGE ================= */}
        <div className="mt-16">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[3px] text-green-700">
              TASTE THE DIFFERENCE
            </p>

            <h2 className={`${H3} mt-2`}>
              Our Flavour Range
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              Something delicious for every taste preference.
            </p>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_0.8fr]">

            <div className="grid gap-3 sm:grid-cols-2">
              {FLAVOURS.map(([name, description], i) => (
                <div
                  key={name}
                  className="group rounded-xl border border-green-100 bg-white p-4 transition hover:border-green-700 hover:bg-green-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-xs font-bold text-green-900 group-hover:bg-lime-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3 className="text-sm font-bold text-green-950 group-hover:text-white">
                        {name}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-gray-500 group-hover:text-green-100">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-green-100 bg-white p-3 shadow-lg">
              <img
                src={brand9}
                alt="AgroKisan Naturals Flavoured Makhana range"
                loading="lazy"
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>

          </div>
        </div>

        {/* ================= PRODUCT GALLERY ================= */}
        <div className="mt-16">
          <div className="mb-7 text-center">
            <h2 className={H3}>
              A Closer Look at Our Products
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Explore the AgroKisan Naturals product collection.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {GALLERY.map((img) => (
              <div
                key={img.alt}
                className="group flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl border border-green-100 bg-white p-2 shadow-sm"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full rounded-lg object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}
        <div className="mt-16">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[3px] text-green-700">
              OUR COMMITMENT
            </p>

            <h2 className={`${H3} mt-2`}>
              Why Choose AgroKisan Naturals?
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {REASONS.map(([name, description], i) => (
              <div
                key={name}
                className="rounded-xl border border-green-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-900 text-sm font-bold text-lime-300">
                  0{i + 1}
                </span>

                <h3 className="mt-4 font-bold text-green-950">
                  {name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ================= BRAND POSTERS ================= */}
      <div className="bg-[#123d27] px-6 py-12 sm:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center justify-items-center gap-8 md:grid-cols-2 md:gap-12">

          {POSTERS.map((img) => (
            <div
              key={img.alt}
              className="flex h-[420px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-2xl p-3"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          ))}

        </div>
      </div>

      {/* ================= FINAL CTA ================= */}
      <div className="mx-auto max-w-[1320px] px-6 py-12 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-green-950 to-green-800 p-7 text-center text-white sm:flex-row sm:p-10 sm:text-left">

          <div>
            <h2 className="text-2xl font-bold">
              Bringing Natural Goodness to Every Bite.
            </h2>

            <p className="mt-2 text-sm leading-6 text-green-100">
              AgroKisan Naturals – Quality, Taste and Tradition.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lime-300 px-6 py-3 text-sm font-bold text-green-950 transition hover:bg-white"
          >
            Get in Touch
            <ArrowRight size={16} />
          </Link>

        </div>
      </div>

    </section>
  );
}
