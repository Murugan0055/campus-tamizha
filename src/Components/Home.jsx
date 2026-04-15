import React, { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { Helmet } from "react-helmet-async";

import TnColleges from "./TnCollege";
import Testimonials from "./Testimonials";
// import NavHeader from "./NavHeader";
import Hero from "./Hero";
import AboutandCounter from "./AboutandCounter.jsx";
import PopulerSection from "./PopulerSection.jsx";
// import Footer from "./Footer.jsx";
import Faq from "./Faq.jsx";
import CollegePredictor from "./CollegePredictor";

// Counter Component with scroll trigger - FIXED VERSION
const AnimatedCounter = ({ end, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const isInView = useInView(counterRef, { once: true, amount: 0.3 });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (isInView && !hasStarted.current) {
      hasStarted.current = true;

      const startTime = Date.now();
      const endTime = startTime + duration * 1000;

      const updateCounter = () => {
        const now = Date.now();
        const remaining = endTime - now;

        if (remaining <= 0) {
          setCount(end);
          return;
        }

        const progress = 1 - remaining / (duration * 1000);
        const current = Math.floor(progress * end);
        setCount(current);

        requestAnimationFrame(updateCounter);
      };

      requestAnimationFrame(updateCounter);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={counterRef}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export default function Home() {                 //    { theme, toggleTheme }
  useEffect(() => {
    // Initialize AOS
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
      });
    }

    // Initialize Counter
    if (typeof $ !== "undefined" && $.fn.counterUp) {
      $(".counter").counterUp({
        delay: 10,
        time: 1000,
      });
    }

    // Initialize Tilt Effect
    if (typeof VanillaTilt !== "undefined") {
      const tiltElements = document.querySelectorAll("[data-tilt]");
      VanillaTilt.init(tiltElements, {
        max: 25,
        speed: 400,
        glare: true,
        "max-glare": 0.5,
      });
    }
  }, []);

  return (
    <>
      <Helmet>
        <title>Campus Thamizha | Find Tamil Nadu Colleges</title>
        <meta
          name="description"
          content="Search, compare, and apply to top Tamil Nadu colleges in one place with Campus Thamizha."
        />
        <link rel="canonical" href="https://campustamizha.com/" />


        <meta property="og:title" content="Campus Thamizha" />
        <meta
          property="og:description"
          content="One platform to apply for Tamil Nadu colleges"
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="body__wrapper">
        {/* Dark/Light Mode Switcher */}
        {/* <div className="mode_switcher my_switcher">
        <button
          id="light--to-dark-button"
          className="light align-items-center"
          onClick={toggleTheme}
          type="button"
        >
      
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="ionicon dark__mode"
            viewBox="0 0 512 512"
          >
            <path
              d="M160 136c0-30.62 4.51-61.61 16-88C99.57 81.27 48 159.32 48 248c0 119.29 96.71 216 216 216 88.68 0 166.73-51.57 200-128-26.39 11.49-57.38 16-88 16-119.29 0-216-96.71-216-216z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="32"
            />
          </svg>

        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="ionicon light__mode"
            viewBox="0 0 512 512"
          >
            <path
              d="M256 48v48M256 416v48M403.08 108.92l-33.94 33.94
                 M142.86 369.14l-33.94 33.94M464 256h-48
                 M96 256H48M403.08 403.08l-33.94-33.94
                 M142.86 142.86l-33.94-33.94"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeMiterlimit="10"
              strokeWidth="32"
            />
            <circle
              cx="256"
              cy="256"
              r="80"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeMiterlimit="10"
              strokeWidth="32"
            />
          </svg>

          <span className="light__mode">Light</span>
          <span className="dark__mode">Dark</span>
        </button>
      </div> */}

        <main className="main_wrapper overflow-hidden">


          {/* Theme Shadows */}
          <div>
            <div className="theme__shadow__circle"></div>
            <div className="theme__shadow__circle shadow__right"></div>
          </div>

          <div id="hero">
            <Hero />
          </div>

          <div id="about">
            <AboutandCounter AnimatedCounter={AnimatedCounter} />
          </div>

          <div id="predictor">
            <CollegePredictor />
          </div>

          <div id="testimonials">
            <Testimonials />
          </div>

          <div id="why">
            <PopulerSection />
          </div>

          <div id="tn">
            <TnColleges />
          </div>

          <div id="faq">
            <Faq />
          </div>

        </main>
      </div>
    </>
  );
}
