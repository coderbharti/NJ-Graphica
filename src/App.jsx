import { useState } from "react";

import Navbar from "./componets/Navbar";
import Hero from "./componets/Hero";
import WhyNow from "./componets/WhyNow";
import WhatWeBuild from "./componets/WhatWeBuild";

function App() {
  return (
    <div className="overflow-x-hidden">
    <Navbar/>
      <Hero/>
      <WhyNow/>
      <WhatWeBuild/>
    </div>
  );
}

export default App;
