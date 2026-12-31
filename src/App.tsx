"use strict";
import { Header } from "./components/layout/header";
import Footer from "./components/layout/foorer";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Meet from "./components/Meet";
import Startdirection from "./components/Start";
import Getdirection from "./components/Getdirection";
import Whatcustumer from "./components/Whatcustumer";
import Ready from "./components/Ready";

function App() {
  return (
    <>
      <div className="w-full relative min-h-full flex flex-col">
        <Header />
        <main className="flex-auto pt-[104px]">
          <Hero />
          <div id="about" className="scroll-mt-[104px]">
            <Features />
          </div>
          <div id="demos" className="scroll-mt-[104px]">
            <Meet />
          </div>
          <Startdirection />
          <Getdirection />
          <Whatcustumer />
          <div id="contact" className="scroll-mt-[104px]">
            <Ready />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
