import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

const PRODUCTS = [
  {
    id: "raw-makhana",
    title: "Raw Makhana",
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
  },
  {
    id: "flavoured-makhana",
    title: "Flavoured Makhana",
    tagline: "Crunchy, Delicious & Full of Flavour.",
    intro: [
      "Experience the perfect combination of taste, crunch and convenience with AgroKisan Naturals Flavoured Makhana.",
      "Our flavoured makhana range transforms traditional fox nuts into delicious ready-to-eat snacks with exciting flavours, offering a delightful alternative for modern snacking preferences.",
    ],
    points: [
      "Delicious range of exciting flavours.",
      "Crunchy and ready-to-eat snacks.",
      "Convenient packaging for everyday consumption.",
      "Carefully selected makhana as the base ingredient.",
      "Suitable for home, office and on-the-go snacking.",
    ],
  },
];

const FLAVOURS = [
  ["Peri Peri", "A bold blend of spicy and tangy flavours with an exciting kick."],
  ["Mac and Cheese", "A rich, creamy and cheesy delight for savoury snack lovers."],
  ["Pudina", "A refreshing minty flavour with a delicious savoury twist."],
  ["Cream & Onion", "A smooth blend of creamy richness and classic onion flavour."],
  ["Chatpata Masala", "A zesty combination of tangy spices and authentic Indian masala."],
  ["Salt & Pepper", "A classic combination of balanced saltiness and subtle peppery spice."],
  ["Sweet Chilli", "A delicious fusion of mild sweetness and spicy chilli heat."],
];

const REASONS = [
  ["Quality Sourcing", "Focus on sourcing quality makhana from established production regions."],
  ["Careful Selection", "Emphasis on product quality, grading and consistency."],
  ["Innovative Products", "Combining traditional agricultural products with modern food preferences."],
  ["Consumer-Centric Packaging", "Convenient and attractive packaging for modern consumers."],
  ["Supporting Agricultural Value Chains", "Creating greater market opportunities for makhana producers and businesses."],
];

const H3 = "text-2xl font-bold text-green-950 sm:text-3xl";

export default function Brand() {
  return (
    <section id="brand" className="scroll-mt-[89px] bg-gradient-to-b from-[#f1f8f1] via-white to-[#edf6ed]">
      <div className="mx-auto max-w-[1400px] px-6 py-12 sm:px-8 xl:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-semibold text-green-700">AgroKisan Naturals</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-green-950 sm:text-3xl">
            Bringing the Goodness of Makhana to Every Home
          </h2>
          <span className="mx-auto mt-5 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" />
         
        </div>

        {/* Product categories */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {PRODUCTS.map((p) => (
            <article key={p.id} id={p.id} className="scroll-mt-[100px] rounded-lg border border-green-100 border-t-4 border-t-green-800 bg-white p-6 sm:p-8">
              <h3 className={H3}>{p.title}</h3>
              {p.tagline && <p className="mt-2 font-semibold text-green-700">{p.tagline}</p>}
              {p.intro.map((t) => (
                <p key={t} className="mt-3 text-sm leading-7 text-gray-600">{t}</p>
              ))}
              <ul className="mt-5 space-y-2">
                {p.points.map((t) => (
                  <li key={t} className="flex gap-2 text-sm text-gray-800">
                    <Check size={18} className="shrink-0 text-green-700" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              {p.idealFor && (
                <p className="mt-5 text-sm text-gray-700">
                  <strong className="text-green-900">Ideal For:</strong> {p.idealFor}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Flavours */}
        <h3 className={`${H3} mt-14 text-center`}>Our Flavour Range</h3>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {FLAVOURS.map(([name, text]) => (
            <div key={name} className="group w-full rounded-lg border border-green-100 bg-white p-5 transition hover:bg-green-800 sm:w-[calc(50%-0.5rem)] xl:w-[calc(25%-0.75rem)]">
              <h4 className="font-semibold text-green-900 group-hover:text-white">{name}</h4>
              <p className="mt-2 text-sm leading-6 text-gray-600 group-hover:text-green-50">{text}</p>
            </div>
          ))}
        </div>

        {/* Why choose */}
        <h3 className={`${H3} mt-14 text-center`}>Why Choose AgroKisan Naturals?</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {REASONS.map(([name, text]) => (
            <div key={name} className="border-l-4 border-lime-500 pl-4">
              <h4 className="font-semibold text-green-950">{name}</h4>
              <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-lg bg-green-900 p-7 text-white sm:p-9 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-2xl font-bold">Discover the Goodness of Makhana!</h3>
            <p className="mt-2 text-sm leading-6 text-green-100">
              Explore our range of premium raw and flavoured makhana products.
              Experience the taste of tradition with AgroKisan Naturals.
            </p>
          </div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-green-900 transition hover:bg-green-100">
            Enquire Now
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}