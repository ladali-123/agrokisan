import { ArrowRight } from "lucide-react";
import contact from "../assets/contact.png";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-[89px] bg-white py-5 lg:py-8">
      {/* Full-width banner, halka border radius, koi overlay nahi */}
      <article className="relative isolate w-full overflow-hidden rounded-xl bg-green-950">
        {/* Content: container ke andar, baaki page ke alignment me */}
        <div className="relative z-10 mx-auto flex min-h-[200px] max-w-[1400px] items-center px-6 py-8 sm:px-8 lg:min-h-[240px] lg:py-8 xl:px-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              Let&apos;s Build the Future of Agriculture Together
            </h2>

            <p className="mt-3 text-sm font-semibold text-lime-300 sm:text-base">
              Have a question or want to collaborate? Get in touch with us.
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-green-50 sm:text-base">
              Connect with AgroKisan to explore collaboration and business opportunities in agricultural innovation.
            </p>

            <a
              href="#contact-form" // abhi form ya email link nahi hai, baad me jod denge
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-green-900 shadow transition hover:-translate-y-0.5 hover:bg-green-50 sm:text-base"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Image: desktop pe poore banner ke peeche (right me), mobile pe text ke neeche */}
        <img
          src={contact}
          alt="Hands holding soil with a young green plant growing from it"
          className="block h-44 w-full object-cover object-right sm:h-52 lg:absolute lg:inset-0 lg:-z-20 lg:h-full"
        />
      </article>
    </section>
  );
}