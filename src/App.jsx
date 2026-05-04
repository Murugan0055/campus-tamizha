import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import ApplyForm from "./Components/ApplyForm";
import CollegeResults from "./Components/CollegeResults";
import Courses from "./Components/Courses";
import CourseDetails from "./Components/CourseDetails";
import CourseCompare from "./Components/CourseCompare";
import Colleges from "./Components/Colleges";
import CollegeDetails from "./Components/CollegeDetails";
import Scholarships from "./Components/Scholarships";
import Exams from "./Components/Exams";
import NavHeader from "./Components/NavHeader";
import Footer from "./Components/Footer";

import "./assets/css/style.css";
import "./assets/css/bootstrap.min.css";


function App() {
  const [loading, setLoading] = useState(true);
  // const [theme, setTheme] = useState("light");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // useEffect(() => {
  //   const savedTheme = localStorage.getItem("theme-color");
  //   const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  //   const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  //   setTheme(initialTheme);
  //   applyTheme(initialTheme);
  // }, []);

  // const applyTheme = (newTheme) => {
  //   document.documentElement.classList.toggle("is_dark", newTheme === "dark");
  //   document.body.classList.toggle("is_dark", newTheme === "dark");
  // };

  // const toggleTheme = () => {
  //   const newTheme = theme === "dark" ? "light" : "dark";
  //   setTheme(newTheme);
  //   localStorage.setItem("theme-color", newTheme);
  //   applyTheme(newTheme);
  // };



  return (
    <>
      {loading && (
        <div id="back__preloader">
          <div id="back__circle_loader"></div>
          <div className="back__loader_logo">
            <img
              src="/images/pre.png"
              alt="Loading"
            />
          </div>
        </div>
      )}

      {!loading && (
        <>
          <NavHeader />          {/*  theme={theme} toggleTheme={toggleTheme} */}

          {/* ROUTES */}
          <Routes>
            <Route path="/" element={<Home />} />      {/*  theme={theme} toggleTheme={toggleTheme} */}
            <Route path="/apply" element={<ApplyForm />} />
            <Route path="/college-results" element={<CollegeResults />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/colleges/:collegeId" element={<CollegeDetails />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetails />} />
            <Route path="/compare" element={<CourseCompare />} />
            <Route path="/scholarships" element={<Scholarships />} />
            <Route path="/exams" element={<Exams />} />
          </Routes>


          <Footer />

        </>
      )}
    </>
  );
}

export default App;
