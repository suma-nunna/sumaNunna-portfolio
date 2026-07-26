import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <section id="home" className="min-h-screen snap-start snap-always">
        <Home />
      </section>

      <section id="about" className="min-h-screen snap-start snap-always">
        <About />
      </section>

      <section id="experience" className="min-h-screen snap-start snap-always">
        <Experience />
      </section>

      <section id="contact" className="min-h-screen snap-start snap-always">
        <Contact />
      </section>
    </>
  );
}

export default App;
