
import { useEffect, useRef } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import heroVideo from "../assets/hero.mp4";

const PLAYBACK_RATE = 0.6;

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const slow = () => {
      v.playbackRate = PLAYBACK_RATE;
    };

    slow();
    v.addEventListener("loadedmetadata", slow);
    v.addEventListener("play", slow);

    return () => {
      v.removeEventListener("loadedmetadata", slow);
      v.removeEventListener("play", slow);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[460px] scroll-mt-[89px] items-center justify-center overflow-hidden bg-green-950 sm:min-h-[520px] lg:min-h-[calc(100dvh-89px-40px)]"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* Green Overlay */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/80 via-green-900/55 to-green-900/30"
        aria-hidden="true"
      />

      {/* Left Aligned Content */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start px-6 pb-16 pt-10 text-left sm:px-8 xl:px-12">
       

        {/* Main Heading */}
        <h1
          className="mt-6 max-w-3xl text-3xl font-extrabold uppercase leading-snug tracking-wide
           text-white [text-shadow:0_2px_3px_rgba(0,30,10,0.9),0_4px_22px_rgba(0,30,10,0.85)] 
           sm:text-4xl lg:text-4xl lg:leading-tight"
        >
          Simplifying Agricultural Value Chain Through{" "}
          <span className="text-lime-200">
            Innovation &amp; Technology.
          </span>
        </h1>

        {/* Heading Underline */}
        <span
          className="mt-6 block h-1 w-20 rounded-full bg-gradient-to-r from-green-500 to-lime-400"
          aria-hidden="true"
        />

        {/* CTA Button */}
        <a
          href="#contact"
          className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-white bg-gradient-to-r from-green-800 to-green-600 py-1.5 pl-7 pr-1.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-black/30 transition duration-300 hover:-translate-y-0.5 hover:from-green-700 hover:to-green-500 hover:shadow-xl sm:py-2 sm:text-base"
        >
          Partner With Us

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-300 text-green-900 transition duration-300 group-hover:translate-x-0.5 group-hover:bg-lime-200 sm:h-9 sm:w-9">
            <ArrowRight
              className="h-4 w-4 sm:h-5 sm:w-5"
              aria-hidden="true"
            />
          </span>
        </a>
      </div>

      {/* Scroll Arrow */}
      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white transition hover:text-lime-300"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
