function LogoGrid({ items }) {
  const isThree = items.length === 3;

  return (
    <ul
      className={`mx-auto mt-8 grid w-full lg:mt-10 ${
        isThree
          ? "max-w-[1000px] grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10 lg:gap-16"
          : "max-w-[1050px] grid-cols-2 gap-7 sm:gap-9 lg:grid-cols-4 lg:gap-10"
      }`}
    >
      {items.map((s) => (
        <li
          key={s.id}
          className="group relative flex h-[135px] items-center justify-center overflow-hidden rounded-xl border border-green-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-400 hover:shadow-lg hover:shadow-green-900/10 sm:h-[155px] sm:p-4"
        >
          <img
            src={s.image}
            alt={s.alt}
            loading="lazy"
            className="block h-full max-h-[120px] w-full max-w-[240px] object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-green-700 to-emerald-400 transition-all duration-300 group-hover:w-1/2" />
        </li>
      ))}
    </ul>
  );
}