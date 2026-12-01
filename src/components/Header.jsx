import { Sprout, MapPin, Package, Users, Handshake } from "lucide-react";

const STATS = [
  { icon: Sprout, value: "100+", label: "Agribusinesses" },
  { icon: MapPin, value: "50+", label: "Districts Covered" },
  { icon: Package, value: "10+", label: "Agricultural Products" },
  { icon: Users, value: "1M+", label: "Farmers & Stakeholders" },
  { icon: Handshake, value: "20+", label: "Partners & Collaborations" },
];

export default function StatsBar() {
  return (
    <section aria-label="AgroKisan in numbers" className="bg-green-100">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-4 gap-y-6 px-6 py-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-5 lg:gap-0 xl:px-12">
        {STATS.map(({ icon: Icon, value, label }, i) => (
          <div
            key={label}
            className={`flex items-center justify-center gap-3 ${
              i === STATS.length - 1 ? "col-span-2 sm:col-span-1" : ""
            } ${i > 0 ? "lg:border-l lg:border-green-900/30" : ""}`}
          >
            <Icon className="h-8 w-8 shrink-0 text-green-800 sm:h-10 sm:w-10" strokeWidth={1.75} aria-hidden="true" />
            <div className="leading-tight">
              <p className="text-xl font-bold text-green-900 sm:text-2xl">{value}</p>
              <p className="text-xs text-gray-700 sm:text-sm">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}