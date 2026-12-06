
import { MapPin, Phone, Navigation } from "lucide-react";
import { Link } from "react-router-dom";
import logo1 from "../assets/logo1.png";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Company", to: "/about" },
  { label: "Post Harvest Value Chain", id: "post-harvest" },
  { label: "Precision Farming Solutions", id: "precision-farming" },
  { label: "Raw Makhana", id: "raw-makhana" },
  { label: "Flavoured Makhana", id: "flavoured-makhana" },
  { label: "Get in Touch", to: "/contact" },
];

const LEGAL = ["Privacy Policy", "Terms & Conditions"];

const ADDRESS =
  "Startup Hub, 9th Floor, Biscoman Tower, Gandhi Maidan, Patna 800001, Bihar";

const PHONE_DISPLAY = "8090163567 / 6207343613";
const PHONE_LINK = "tel:+918090163567";
const SECOND_PHONE_LINK = "tel:+916207343613";

const MAP_SRC =
  "https://www.google.com/maps?q=Biscomaun+Bhavan,+Ali+Nagar+Colony,+Salimpur+Ahra,+Golambar,+Patna,+Bihar+800001&output=embed";

const DIRECTIONS_LINK =
  "https://www.google.com/maps/dir//Biscomaun+Bhavan,+Ali+Nagar+Colony,+Salimpur+Ahra,+Golambar,+Patna,+Bihar+800001";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/agrokisan/home/",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/agrokisan_india/",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@agro_kisan",
    icon: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-green-950 text-green-50">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-12 sm:px-8 lg:grid-cols-[1.1fr_1fr_1.2fr] lg:gap-12 lg:py-14 xl:px-12">

        {/* Col 1: Logo, Tagline, Contact, Social */}
        <div>
          <Link to="/" aria-label="AgroKisan home" className="inline-block">
            <img src={logo1} alt="AgroKisan" className="h-11 w-auto sm:h-12" />
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-green-50 sm:text-base">
            Transforming Agriculture Through Technology, Strengthening Value Chains Through Innovation.
          </p>

          <ul className="mt-6 space-y-3 text-sm sm:text-base">
            {/* Address */}
            <li className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-lime-400"
                aria-hidden="true"
              />
              <span className="max-w-xs leading-relaxed">{ADDRESS}</span>
            </li>

            {/* Phone Numbers */}
            <li className="flex items-center gap-3">
              <Phone
                className="h-5 w-5 shrink-0 text-lime-400"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PHONE_LINK}
                  className="whitespace-nowrap transition hover:text-lime-300"
                >
                  8090163567
                </a>

                <span>/</span>

                <a
                  href={SECOND_PHONE_LINK}
                  className="whitespace-nowrap transition hover:text-lime-300"
                >
                  6207343613
                </a>
              </div>
            </li>
          </ul>

          {/* Social Media */}
          <ul className="mt-6 flex items-center gap-3" aria-label="Social media">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-green-600 text-green-50 transition hover:-translate-y-0.5 hover:border-lime-400 hover:bg-lime-400 hover:text-green-950"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {s.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 2: Quick Links */}
        <nav aria-label="Footer">
          <h3 className="text-lg font-bold text-white">Quick Links</h3>

          <span
            className="mt-2 block h-1 w-12 rounded-full bg-lime-400"
            aria-hidden="true"
          />

          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:text-base">
            {LINKS.map((l) => (
              <li key={l.to || l.id}>
                {l.to ? (
                  <Link to={l.to} className="transition hover:text-lime-300">
                    {l.label}
                  </Link>
                ) : (
                  <a
                    href={`/#${l.id}`}
                    className="transition hover:text-lime-300"
                  >
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Col 3: Find Us / Map */}
        <div>
          <h3 className="text-lg font-bold text-white">Find Us</h3>

          <span
            className="mt-2 block h-1 w-12 rounded-full bg-lime-400"
            aria-hidden="true"
          />

          <div className="mt-5 rounded-2xl border border-lime-400 shadow-lg shadow-black/30 sm:p-1">
            <div className="overflow-hidden rounded-xl">
              <iframe
                title="AgroKisan office location"
                src={MAP_SRC}
                className="block h-56 w-full sm:h-64"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <a
            href={DIRECTIONS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-lime-300 transition hover:text-white"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get Directions
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-800">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-6 py-5 text-center text-xs sm:px-8 sm:text-sm md:flex-row md:text-left xl:px-12">

          <p>&copy; Krishi Samriddhi Solutions Pvt. Ltd.</p>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {LEGAL.map((t) => (
              <li key={t}>
                <a href="#" className="transition hover:text-lime-300">
                  {t}
                </a>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </footer>
  );
}
