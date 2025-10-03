import { useEffect } from "react";
import AOS from "@reimujs/aos";
import "@reimujs/aos/dist/aos.css";

import { RxLinkBreak2 } from "react-icons/rx";
import whythis from "../assets/whythis.png";

function WhyNow() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
        mirror: false,
    });
  }, []);

  return (
    <div className="py-12 px-6 md:px-16" id="whynow">
      <h1
        className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold underline underline-offset-8 md:underline-offset-12 text-amber-500"
        data-aos="fade-up"
      >
        Why This, Why Now
      </h1>

      <div className="flex flex-col lg:flex-row items-center bg-gray-50 mt-12 rounded-lg p-6 md:p-12 gap-8">
        <div className="flex-1 flex justify-center md:justify-start">
          <img
            src={whythis}
            className="max-w-xs md:max-w-lg w-full h-auto rounded-lg shadow-md"
            alt="Why This"
            data-aos="fade-right"
          />
        </div>

        <div className="flex-1" data-aos="fade-left">
          <ul className="space-y-6 text-gray-700 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-amber-500 mt-1">
                <RxLinkBreak2 size={24} />
              </span>
              Students went digital. Your systems didn’t.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-500 mt-1">
                <RxLinkBreak2 size={24} />
              </span>
              Excel + WhatsApp ops = slow follow-ups, missed fees, empty seats.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-500 mt-1">
                <RxLinkBreak2 size={24} />
              </span>
              Institutes winning today have seamless, secure, cross-platform
              experiences + a real build partner (not just a “website guy”).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default WhyNow;
