import Navbar from "./components/Navbar";
import About from "./components/About";
import Experience from "./components/Experience";
import Skill from "./components/Skill";
import Project from "./components/Project";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans bg-black text-gray-100 min-h-screen">
      <Navbar />
      <About />
      <Experience />
      <Skill />
      <Project />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}
