import Navbar from "./components/Navbar.jsx";
import CursorCoords from "./components/CursorCoords.jsx";
import Hero from "./sections/Hero.jsx";
import Skills from "./sections/Skills.jsx";
import Focus from "./sections/Focus.jsx";
import Work from "./sections/Work.jsx";
import Publications from "./sections/Publications.jsx";
import Notes from "./sections/Notes.jsx";
import About from "./sections/About.jsx";
import Contact from "./sections/Contact.jsx";

const App = () => {
  const year = new Date().getFullYear();

  return (
    <div className="relative min-h-screen bg-night-900 text-ash-200">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(7,8,12,0)_45%)]" />
      <CursorCoords />
      <div className="relative z-10">
        <Navbar />
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-28 lg:px-10">
          <Hero />
          <Skills />
          <Focus />
          <Work />
          <Publications />
          <Notes />
          <About />
          <Contact />
        </main>
        <footer className="border-t border-white/5 py-10 text-center text-xs uppercase tracking-[0.3em] text-ash-400">
          © {year} Darian Lalla. Built with React, Vite &amp; Tailwind.
        </footer>
      </div>
    </div>
  );
};

export default App;
