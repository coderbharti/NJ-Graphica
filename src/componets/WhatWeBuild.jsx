import { useEffect } from "react";
import AOS from "@reimujs/aos";
import "@reimujs/aos/dist/aos.css";
import { RxLinkBreak2 } from "react-icons/rx";
import build from "../assets/Build.png"

function WhatWeBuild() {

     useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true, 
      mirror: false,    
  });
}, []);
  return (


   <div className="py-12 px-6 md:px-16" id="build">
 
<h1 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold underline underline-offset-8 md:underline-offset-12 text-amber-500" data-aos="fade-up">
  What We Build
</h1>


  
  <div className="flex flex-col lg:flex-row items-center mt-12 rounded-lg p-6 md:p-12 gap-8">
    
   

   
    <div className="flex-1" data-aos="fade-right">
      <ul className="space-y-6 text-gray-700 text-lg">
        <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
         Admissions Engine: Lead capture → routing → SLAs → reminders → fee links.
        </li>
         <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
        LMS & Course Store: Live/recorded classes, quizzes, progress, certificates.
        </li>
        <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
          Student/Parent Portal: Schedules, results, payments, support.
        </li>
        <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
          Counsellor Console: Scripts, tasks, tracking; manager dashboards.
        </li>
          <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
        Payments & EMIs: Online fees, auto-reminders, receipts.
        </li>

         <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
         Multi-Centre Controls: Branch targets, performance, audit logs.
        </li>
         <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
         Mobile-First & Cross-Platform.
        </li>
           <li className="flex items-start gap-3">
          <span className="text-amber-500 mt-1"><RxLinkBreak2 size={24} /></span>
        AI Assist (Optional).
        </li>
      </ul>
    </div>

        <div className="flex-1 flex justify-center md:justify-start">
      <img src={build} className="max-w-xs md:max-w-lg w-full h-auto rounded-lg shadow-md" alt="Why This"  data-aos="fade-left" />
    </div>


  </div>
</div>

  )
}

export default WhatWeBuild;