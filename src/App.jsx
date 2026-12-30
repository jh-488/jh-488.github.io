import Navbar from "./components/navbar/Navbar";
import Hero from './components/hero/Hero';
import Projects from './components/projects/Projects';
import Experience from './components/experience/Experience';
import About from './components/about/About';
import Contact from './components/contact/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  )
}

export default App
