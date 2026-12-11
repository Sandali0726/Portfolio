import Navbar from "./components/Navbar";
import About from "./components/About";
import Experience from "./components/Experience";
import Skill from "./components/Skill";
import Project from "./components/Project";
import Achievements from "./components/Achievements";
import Volunteering from "./components/Volunteering";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans bg-white text-gray-900 dark:bg-black dark:text-gray-100 min-h-screen">
      <Navbar />
      <About />
      <Experience />
      <Skill />
      <Project />
      <Achievements />
      <Volunteering />
      <Contact />
      <Footer />
    </div>
  );
}
