
import { useEffect } from "react";

import Header from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Portfolio from "./components/Portfolio";
import Experience from "./components/Experience";

function App() {

  // useEffect(() => {
  //   window.AOS?.init({
  //     duration: 600,
  //     easing: "ease-in-out",
  //     once: true,
  //     mirror: false
  //   });

  //   window.GLightbox?.({
  //     selector: ".glightbox"
  //   });

  //   const toggleScrolled = () => {
  //     const clients = document.getElementById("clients");

  //     if (!clients) return;

  //     const clientsTop = clients.getBoundingClientRect().top;

  //     document.body.classList.toggle(
  //       "scrolled",
  //       clientsTop < window.innerHeight
  //     );
  //   };

  //   toggleScrolled();

  //   window.addEventListener("scroll", toggleScrolled, { passive: true });
  //   window.addEventListener("resize", toggleScrolled);

  //   return () => {
  //     window.removeEventListener("scroll", toggleScrolled);
  //     window.removeEventListener("resize", toggleScrolled);
  //     document.body.classList.remove("scrolled");
  //   };
  // }, []);

  return (
    <>
      <Header />

      <main className="main">

        <Hero />

        <About />

        <Experience />

        <Skills />

        <Portfolio />

      </main>

      <Footer />
    </>
  );
}

export default App;
