import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0d0f] text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <About />
        <Projects />
        <Experience />
        <Certifications />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
