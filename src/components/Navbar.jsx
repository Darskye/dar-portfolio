const Navbar = () => {
  return (
    <header className="fixed left-0 top-0 z-30 w-full border-b border-white/5 bg-night-900/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 lg:px-10">
        <a
          href="#top"
          className="font-display text-xs uppercase tracking-[0.4em] text-ash-200"
        >
          DL · Environmental Data Studio
        </a>
        <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.35em] text-ash-300">
          <a href="#about" className="transition hover:text-neon-400">
            About
          </a>
          <a href="#skills" className="transition hover:text-neon-400">
            Skills
          </a>
          <a href="#focus" className="transition hover:text-neon-400">
            Focus
          </a>
          <a href="#work" className="transition hover:text-neon-400">
            Work
          </a>
          <a href="#publications" className="transition hover:text-neon-400">
            Publications
          </a>
          <a href="#notes" className="transition hover:text-neon-400">
            Notes
          </a>
          <a href="#contact" className="transition hover:text-neon-400">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
