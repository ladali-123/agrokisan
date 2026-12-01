import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import contact from "../assets/contact.png";

const inputCls =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-500 transition focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-200 sm:text-base";
const labelCls = "mb-1 block text-sm font-semibold text-green-900";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO: yahan form ka data kisi service/API ko bhejna hai (EmailJS, Formspree ya apna backend)
    console.log("Enquiry:", data);
    e.currentTarget.reset();
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-[89px] overflow-hidden border-t-2 border-green-200 bg-white"
    >
      {/* Halka gradient: sirf right half me (desktop), beech ki taraf white me ghulta hai */}
      <div
        className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-gradient-to-l from-green-200 via-green-100 to-white lg:block"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1400px] px-6 py-8 sm:px-8 lg:py-14 xl:px-12">
        {/* Heading (center) */}
        <div className="text-center">
          <h2
            className="inline-block bg-gradient-to-r from-green-900 via-green-800 to-green-600
           bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-4xl"
          >
            Contact Us
          </h2>
          <span className="mx-auto mt-2 block h-1 w-20 rounded-full bg-gradient-to-r from-green-800 to-green-400" aria-hidden="true" />
        </div>

        <div className="mt-6 grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          {/* Left: form */}
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelCls}>Full Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your full name" className={inputCls} />
            </div>
            <div>
              <label htmlFor="organisation" className={labelCls}>Organisation / Company Name</label>
              <input id="organisation" name="organisation" type="text" autoComplete="organization" placeholder="Your organisation" className={inputCls} />
            </div>
            <div>
              <label htmlFor="email" className={labelCls}>Email Address</label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
            </div>
            <div>
              <label htmlFor="mobile" className={labelCls}>Mobile Number</label>
              <input id="mobile" name="mobile" type="tel" required autoComplete="tel" placeholder="Your mobile number" className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="subject" className={labelCls}>Subject</label>
              <input id="subject" name="subject" type="text" required placeholder="How can we help?" className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className={labelCls}>Your Message</label>
              <textarea id="message" name="message" rows={3} required placeholder="Write your message here" className={`${inputCls} resize-y`} />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-green-800 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-green-900/20 transition hover:-translate-y-0.5 hover:bg-green-900 sm:text-base"
              >
                Send Enquiry
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>

              {sent && (
                <p role="status" className="mt-3 flex items-center gap-2 text-sm font-semibold text-green-800 sm:text-base">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  Thank you! Your enquiry has been received.
                </p>
              )}
            </div>
          </form>

          {/* Right: simple pic, bina card ke, height cap ke saath */}
          <div className="mx-auto w-full max-w-sm lg:max-w-none lg:pl-10 xl:pl-16">
            <img
              src={contact}
              alt="Hands holding soil with a young green plant growing from it"
              className="mx-auto block aspect-[4/3] max-h-[240px] w-full object-contain sm:max-h-[300px] lg:max-h-[340px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}