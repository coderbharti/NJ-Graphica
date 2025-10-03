import { useState, useEffect, useRef } from "react";
import AOS from "@reimujs/aos";
import "@reimujs/aos/dist/aos.css";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navRef = useRef(null);

  const sectionIds = ["hero", "whynow", "build"];

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, mirror: false });
  }, []);

  useEffect(() => {
    let rafId = null;

    const getNavHeight = () =>
      navRef.current?.getBoundingClientRect().height ?? 80;

    const calcActive = () => {
      const navHeight = getNavHeight();

      const scrollPos = window.scrollY + navHeight + 8;

      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;

        if (scrollPos >= top) {
          current = id;
        } else {
          break;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(calcActive);
    };

    calcActive();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", calcActive);
    window.addEventListener("load", calcActive);

    const imgs = Array.from(document.images);
    imgs.forEach((img) => img.addEventListener("load", calcActive));

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", calcActive);
      window.removeEventListener("load", calcActive);
      imgs.forEach((img) => img.removeEventListener("load", calcActive));
    };
  }, []);

  const isActive = (id) => activeSection === id;

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between py-4 px-6 md:px-16 shadow-md bg-white"
    >
      <h1 className=" text-2xl md:text-4xl text-yellow-500 font-bold" data-aos="fade-down">
        NJ Graphica
      </h1>

      <div
        className="hidden lg:flex items-center space-x-12"
        data-aos="fade-down"
      >
        <ul className="flex items-center space-x-8">
          <li>
            <a
              href="#hero"
              className={`text-2xl font-medium transition-colors duration-200 ${
                isActive("hero")
                  ? "text-amber-500 underline underline-offset-8"
                  : "text-gray-600 hover:text-amber-500"
              }`}
            >
              Hero
            </a>
          </li>

          <li>
            <a
              href="#whynow"
              className={`text-2xl font-medium transition-colors duration-200 ${
                isActive("whynow")
                  ? "text-amber-500 underline underline-offset-8"
                  : "text-gray-600 hover:text-amber-500"
              }`}
            >
              Why Now
            </a>
          </li>

          <li>
            <a
              href="#build"
              className={`text-2xl font-medium transition-colors duration-200 ${
                isActive("build")
                  ? "text-amber-500 underline underline-offset-8"
                  : "text-gray-600 hover:text-amber-500"
              }`}
            >
              What We Build
            </a>
          </li>
        </ul>

        <button className="bg-yellow-500 px-4 py-2 rounded-lg text-white font-semibold hover:bg-yellow-400 transition-colors">
          Book Now
        </button>
      </div>

      <div className="lg:hidden flex items-center">
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="text-gray-700 focus:outline-none text-2xl"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <AnimatePresence>
  {isOpen && (
    <motion.div
      key="mobile-menu"
      initial={{ opacity: 0, x: "100%" }}
      animate={{ opacity: 1, x: "0%" }}
      exit={{ opacity: 0, x: "100%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="absolute top-full right-0 w-full bg-white shadow-md rounded-lg lg:hidden"
    >
      <ul className="flex flex-col p-4 space-y-4">
        <li>
          <a
            href="#hero"
            className={`text-lg font-medium block py-2 ${
              isActive("hero") ? "text-amber-500" : "text-gray-600"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Hero
          </a>
        </li>
        <li>
          <a
            href="#whynow"
            className={`text-lg font-medium block py-2 ${
              isActive("whynow") ? "text-amber-500" : "text-gray-600"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Why Now
          </a>
        </li>
        <li>
          <a
            href="#build"
            className={`text-lg font-medium block py-2 ${
              isActive("build") ? "text-amber-500" : "text-gray-600"
            }`}
            onClick={() => setIsOpen(false)}
          >
            What We Build
          </a>
        </li>
        <li>
          <button className="bg-yellow-500 w-full px-4 py-2 rounded-lg text-white font-semibold">
            Book Now
          </button>
        </li>
      </ul>
    </motion.div>
  )}
</AnimatePresence>


      {/* {isOpen && (
        <div className="absolute top-full right-0 w-full bg-white shadow-md rounded-lg lg:hidden">
          <ul className="flex flex-col p-4 space-y-4">
            <li>
              <a
                href="#hero"
                className={`text-lg font-medium block py-2 ${
                  isActive("hero") ? "text-amber-500" : "text-gray-600"
                }`}
                onClick={() => setIsOpen(false)}
              >
                Hero
              </a>
            </li>
            <li>
              <a
                href="#whynow"
                className={`text-lg font-medium block py-2 ${
                  isActive("whynow") ? "text-amber-500" : "text-gray-600"
                }`}
                onClick={() => setIsOpen(false)}
              >
                Why Now
              </a>
            </li>
            <li>
              <a
                href="#build"
                className={`text-lg font-medium block py-2 ${
                  isActive("build") ? "text-amber-500" : "text-gray-600"
                }`}
                onClick={() => setIsOpen(false)}
              >
                What We Build
              </a>
            </li>
            <li>
              <button className="bg-yellow-500 w-full px-4 py-2 rounded-lg text-white font-semibold">
                Book Now
              </button>
            </li>
          </ul>
        </div>
      )} */}
    </nav>
  );
}
