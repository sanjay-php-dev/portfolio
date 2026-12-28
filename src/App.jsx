
import { useEffect } from "react";

import Header from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";

function App() {

  useEffect(() => {
    window.AOS?.init({
      duration: 600,
      easing: "ease-in-out",
      once: true,
      mirror: false
    });

    window.GLightbox?.({
      selector: ".glightbox"
    });

    const toggleScrolled = () => {
      const hero = document.getElementById("hero");
      const header = document.getElementById("header");

      if (!hero) return;

      const headerHeight = header?.offsetHeight || 0;
      const heroBottom = hero.getBoundingClientRect().bottom;

      document.body.classList.toggle(
        "scrolled",
        heroBottom <= headerHeight + 20
      );
    };

    toggleScrolled();

    window.addEventListener("scroll", toggleScrolled);
    window.addEventListener("resize", toggleScrolled);

  return () => {
    window.removeEventListener("scroll", toggleScrolled);
    window.removeEventListener("resize", toggleScrolled);
    document.body.classList.remove("scrolled");
  };
}, []);

  return (
    <>
      <Header />

      <main className="main">

        <Hero />

        <About />

        <Skills />

        <Services />

        <Portfolio />

        <Contact />

      </main>

      <Footer />
    </>
  );
}

export default App;
