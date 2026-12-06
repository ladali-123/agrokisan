
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ArrowRight } from "lucide-react";
import logo from "../assets/logo.png";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Company", to: "/about" },
  {
    label: "Solutions",
    children: [
      { label: "Post Harvest Value Chain", id: "post-harvest" },
      { label: "Precision Farming Solutions", id: "precision-farming" },
    ],
  },
  {
    label: "Our Brand",
    children: [
      { label: "Raw Makhana", id: "raw-makhana" },
      { label: "Flavoured Makhana", id: "flavoured-makhana" },
    ],
  },
];

const IDS = [
  ...new Set(
    NAV_ITEMS.flatMap((i) =>
      i.children ? i.children.map((c) => c.id) : []
    )
  ),
];

function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActive(e.target.id)
        ),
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

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const active = useActiveSection(IDS);
  const { pathname } = useLocation();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);

    document.addEventListener("keydown", onKey);

    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  const topLinkCls = (isActive) =>
    `flex w-full items-center justify-between gap-1 rounded-lg px-3 py-3 text-left text-[15px] font-medium transition-colors hover:text-green-800
     xl:w-auto xl:justify-start xl:px-3 xl:py-2 xl:text-[15px]
     ${isActive ? "font-semibold text-green-800" : "text-gray-900"}`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b-[3px] border-green-800 bg-white shadow-sm">
        <nav
          className="flex h-[86px] w-full items-center justify-between pl-9 pr-11 sm:pl-11 sm:pr-[52px] xl:pl-[60px] xl:pr-[100px] 2xl:pr-[132px]"
          aria-label="Main"
        >
          {/* Left: Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center"
            aria-label="AgroKisan home"
          >
            <img
              src={logo}
              alt="AgroKisan"
              className="h-12 w-auto sm:h-14 lg:h-16"
            />
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 xl:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          {/* Mobile Overlay */}
          <div
            className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 xl:hidden ${
              open ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            onClick={close}
            aria-hidden="true"
          />

          {/* Navigation Menu */}
          <div
            id="menu"
            className={`fixed right-0 top-0 z-50 max-h-dvh w-[78%] min-w-[240px] max-w-sm overflow-y-auto rounded-l-xl bg-white px-4 pb-6 pt-4 shadow-2xl transition-transform duration-300 ease-out
              ${open ? "translate-x-0" : "translate-x-full"}
              xl:static xl:ml-auto xl:flex xl:max-h-none xl:w-auto xl:min-w-0 xl:max-w-none xl:translate-x-0 xl:items-center xl:gap-3 xl:overflow-visible xl:rounded-none xl:bg-transparent xl:p-0 xl:shadow-none`}
          >
            <button
              className="mb-2 ml-auto flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 xl:hidden"
              aria-label="Close menu"
              onClick={close}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <ul className="flex flex-col gap-0.5 xl:flex-row xl:items-center xl:gap-1">
              {NAV_ITEMS.map((item) => {
                if (item.children) {
                  const isOpen = expanded === item.label;
                  const hasActive = item.children.some(
                    (c) => c.id === active
                  );

                  return (
                    <li key={item.label} className="group relative">
                      <button
                        type="button"
                        className={topLinkCls(hasActive)}
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpanded(isOpen ? null : item.label)
                        }
                      >
                        {item.label}

                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 xl:group-hover:rotate-180 xl:group-focus-within:rotate-180 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <ul
                        className={`${isOpen ? "block" : "hidden"} ml-3 border-l-2 border-green-200 pl-2
                          xl:ml-0 xl:block xl:min-w-[230px] xl:rounded-xl xl:border xl:border-green-100 xl:bg-white xl:p-2 xl:shadow-xl xl:shadow-green-900/10
                          xl:invisible xl:absolute xl:left-0 xl:top-full xl:z-50 xl:translate-y-1 xl:opacity-0 xl:transition xl:duration-200
                          xl:group-hover:visible xl:group-hover:translate-y-0 xl:group-hover:opacity-100
                          xl:group-focus-within:visible xl:group-focus-within:translate-y-0 xl:group-focus-within:opacity-100`}
                      >
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <a
                              href={`/#${c.id}`}
                              onClick={close}
                              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-green-50 hover:text-green-800 xl:whitespace-nowrap ${
                                c.id === active
                                  ? "text-green-800"
                                  : "text-gray-800"
                              }`}
                            >
                              {c.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={close}
                      aria-current={
                        pathname === item.to ? "page" : undefined
                      }
                      className={topLinkCls(pathname === item.to)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Get in Touch Button */}
            <Link
              to="/contact"
              onClick={close}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-green-900 px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-green-800 xl:ml-2 xl:mt-0 xl:w-auto"
            >
              Get in Touch

              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-green-900">
                <ArrowRight
                  className="h-3 w-3"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
