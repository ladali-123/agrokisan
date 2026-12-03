import { Sprout, Tractor, Users, Warehouse, Boxes, Factory, Ship } from "lucide-react";
import serve from "../assets/serve.png";

const TITLE = "Whom We Serve";

const AUDIENCE = [
  {
    icon: Tractor,
    title: "Farmers",
    text: "Access new markets, connect with buyers, explore better selling opportunities and participate in organized agricultural supply chains.",
  },
  {
    icon: Users,
    title: "Farmer Producer Organisations (FPOs)",
    text: "Strengthen collective marketing, aggregate agricultural commodities, access institutional buyers and improve business opportunities for members.",
  },
  {
    icon: Warehouse,
    title: "Agribusiness Enterprises",
    text: "Discover reliable suppliers, streamline procurement, connect with commodity aggregators and improve sourcing efficiency.",
  },
  {
    icon: Boxes,
    title: "Traders & Wholesalers",
    text: "Expand business networks, discover new suppliers and buyers, and access wider commodity markets.",
  },
  {
    icon: Factory,
    title: "Food Processors & Manufacturers",
    text: "Source quality agricultural raw materials and build reliable procurement networks.",
  },
  {
    icon: Ship,
    title: "Exporters & Institutional Buyers",
    text: "Connect with agricultural suppliers and explore structured commodity sourcing opportunities.",
  },
];

export default function WhomWeServe() {
  return (
    <section id="whom-we-serve" className="scroll-mt-[89px] border-t border-green-100 bg-green-50/70">
      {/* Upar ka padding zyada (pt-12 / lg:pt-16) taaki upar ke section se chipke nahi */}
      <div className="mx-auto max-w-[1400px] px-6 pb-8 pt-12 sm:px-8 lg:pb-10 lg:pt-16 xl:px-12">
        {/* Heading (center) */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-900 via-green-800 to-green-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl lg:text-4xl">
            <Sprout className="h-6 w-6 shrink-0 text-green-700 sm:h-8 sm:w-8" aria-hidden="true" />
            {TITLE}
          </h2>
          <span className="mx-auto mt-2 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" aria-hidden="true" />
        </div>

        {/* Cards: mobile 1, tablet 2, laptop+ 3 (6 cards = 2 clean rows) */}
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5">
          {AUDIENCE.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10"
            >
              {/* Pic: card ke neeche chipki (same pic sabme), text uske upar */}
              <img
                src={serve}
                alt=""
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 w-full object-cover object-bottom"
              />

              {/* Content: icon left, green line, text right */}
              <div className="relative z-10 flex items-start gap-3 px-4 pb-16 pt-4 sm:gap-4 sm:px-5">
                {/* Halka outline icon */}
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700 ring-1 ring-green-200 transition duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.5} aria-hidden="true" />
                </span>

                {/* Vertical green line + text */}
                <div className="min-w-0 border-l-2 border-green-700 pl-3 sm:pl-4">
                  <h3 className="text-[17px] font-bold leading-snug text-green-900">{title}</h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-gray-800">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}