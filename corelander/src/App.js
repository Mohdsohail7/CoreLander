// src/App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="overflow-x-hidden scroll-smooth bg-[#0c0c0c] text-white font-poppins">
      {/* Navbar */}
      <Navbar />

      {/* Sections */}
      <section id="hero"><Hero /></section>
      <section id="about"><About /></section>
      <section id="capabilities"><Capabilities /></section>
      <section id="highlights"><Highlights /></section>
      <section id="contact"><Contact /></section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
