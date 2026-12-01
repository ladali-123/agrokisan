import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

// Brief section 2 ke mutabik 10 menu, same order
const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Our Businesses", id: "businesses" },
  { label: "Our Commodities", id: "commodities" },
  { label: "Our Impact", id: "impact" },
  { label: "Our Partners", id: "partners" },
  { label: "Our Investors", id: "investors" },
  { label: "Our Supporters", id: "supporters" },
  { label: "Meet Our Team", id: "team" },
  { label: "Contact Us", id: "contact" },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const IDS = NAV_ITEMS.map((i) => i.id);

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile/tablet drawer
  const [hovered, setHovered] = useState(null); // jis menu pe mouse/focus hai
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const close = () => setOpen(false);

  
  const shownId = hovered ?? active;

  const linkCls = (id) =>
    `relative block w-full px-3 py-3 text-left text-[15px] font-medium transition-colors
     after:absolute after:bottom-1.5 after:left-3 after:right-3 after:h-0.5 after:origin-left after:rounded-full after:bg-green-800 after:transition-transform after:duration-300
     xl:w-auto xl:px-2.5 xl:py-2 xl:text-[14px] xl:after:bottom-0 xl:after:left-2.5 xl:after:right-2.5
     ${id === active ? "font-semibold" : ""}
     ${id === shownId ? "text-green-800 after:scale-x-100" : "text-gray-900 after:scale-x-0"}`;

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-green-800 bg-white">
      <nav className="flex h-[86px] w-full items-center justify-between px-6 sm:px-8 xl:px-12" aria-label="Main">
        {/* Left: logo */}
        <a href="#home" className="flex shrink-0 items-center" aria-label="AgroKisan home">
          <img src={logo} alt="AgroKisan" className="h-10 w-auto sm:h-11" />
        </a>

        {/* Mobile hamburger */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 xl:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(true)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        {/* Mobile overlay */}
        <div
          className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 xl:hidden ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          onClick={close}
          aria-hidden="true"
        />

       
        <div
          id="menu"
          className={`fixed right-0 top-0 z-50 max-h-dvh w-1/2 min-w-[220px] overflow-y-auto rounded-l-xl bg-white px-4 pb-6 pt-4 shadow-2xl transition-transform duration-300 ease-out
            ${open ? "translate-x-0" : "translate-x-full"}
            xl:static xl:ml-auto xl:max-h-none xl:w-auto xl:min-w-0 xl:translate-x-0 xl:overflow-visible xl:rounded-none xl:bg-transparent xl:p-0 xl:shadow-none`}
        >
          <button
            className="mb-2 ml-auto flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 xl:hidden"
            aria-label="Close menu"
            onClick={close}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <ul
            className="flex flex-col gap-0.5 xl:flex-row xl:items-center xl:justify-end xl:gap-0.5"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_ITEMS.map((item) =>
              item.id === "contact" ? (
                <li key={item.id} className="mt-2 xl:ml-2 xl:mt-0" onMouseEnter={() => setHovered(item.id)}>
                  <a
                    href="#contact"
                    onClick={close}
                    className="block whitespace-nowrap rounded-full bg-green-800 px-5 py-2.5 text-center text-[15px] font-semibold text-white transition hover:bg-green-900 xl:py-2 xl:text-[14px]"
                  >
                    {item.label}
                  </a>
                </li>
              ) : (
                <li key={item.id} onMouseEnter={() => setHovered(item.id)}>
                  <a
                    href={`#${item.id}`}
                    onClick={close}
                    onFocus={() => setHovered(item.id)}
                    onBlur={() => setHovered(null)}
                    className={`${linkCls(item.id)} xl:whitespace-nowrap`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}