import { useEffect } from "react";
import AOS from "@reimujs/aos";
import "@reimujs/aos/dist/aos.css";
import heroImg from "../assets/two.png";
import backImg from "../assets/three.png";

function Hero() {

     useEffect(() => {
  AOS.init({
    duration: 1000, 
    once: true,    
  });
}, []);
  return (


    <div className="pt-20 bg-amber-50/20  min-h-screen" id="hero">
   <div className="flex flex-col lg:flex-row items-center justify-between px-4  md:px-16 md:py-15 " >
  
  <div id="hero-content" className="max-w-xl text-center lg:text-left mb-8 lg:mb-0"  data-aos="fade-right">
    <h1 className=" text-3xl lg:text-5xl font-bold text-gray-700 leading-tight mb-4 ">
      Stop Losing Admissions to Broken Systems.
    </h1>
    <p className="text-lg text-gray-700 mb-8">
      Consultation + Development for Education Institutes. We plug leaks,
      streamline ops, and help you scale—without adding headcount.
    </p>
    <button className="bg-yellow-500 px-6 py-3 rounded-lg shadow-md hover:bg-yellow-400 transition text-white font-bold">
      Book Your Free System Growth Audit
    </button>
  </div>


  <div className="flex  justify-end items-center ">
    <img src={backImg} className="max-w-sm lg:max-w-xl w-full h-auto" data-aos="fade-left" />
  </div>
</div>
</div>

  );
}

export default Hero;
