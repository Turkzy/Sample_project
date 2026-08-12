import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Homepage from "./pages/Homepage.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import About from "./pages/About.jsx";
import Experience from "./pages/Experience.jsx";
import Projects from "./pages/Projects.jsx";
import TechStack from "./pages/TechStack.jsx";
import GithubActivity from "./pages/GithubActivity.jsx";
import Contact from "./pages/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ParticleBackground from "./components/LetterGlitchBackground.jsx";
import PremiumCursor from "./components/PremiumCursor.jsx";
import SkeletonLoader from "./components/SkeletonLoader.jsx";

const Home = () => {
  return (
    <>
      <PremiumCursor />
      <Navbar />
      <Homepage />
      <About />
      <Experience />
      <ParticleBackground>
        <TechStack />
      </ParticleBackground>
      <GithubActivity />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });

    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SkeletonLoader />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
