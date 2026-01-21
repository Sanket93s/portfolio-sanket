export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50
      bg-white/10 backdrop-blur-md border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-10">
        <nav className="h-20 flex items-center justify-between">

          {/* LOGO */}
          <div className="text-xl md:text-2xl font-bold text-white">
            Sanket
          </div>

          {/* NAV LINKS */}
          <ul className="flex items-center gap-10 md:gap-14 text-base md:text-lg font-medium text-white">
            <li>
              <a href="#home" className="hover:text-indigo-300 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-indigo-300 transition">
                About
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-indigo-300 transition">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-indigo-300 transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-indigo-300 transition">
                Contact
              </a>
            </li>
          </ul>

        </nav>
      </div>
    </header>
  );
}
