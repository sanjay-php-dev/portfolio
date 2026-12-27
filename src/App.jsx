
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
