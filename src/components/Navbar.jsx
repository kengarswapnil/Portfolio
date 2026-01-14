function Navbar() {
  return (
    <>
      <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <a href="#" className="text-3xl font-bold text-white">
              Swapnil<span className="text-purple">Kengar</span>
            </a>
            <div className="w-4 h-4 bg-purple rounded-full" />
          </div>
          <div className="hidden md:flex space-x-10">
            <a
              href="#home"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Home</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#about"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>About</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#skills"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Skills</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#projects"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Projects</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#experience"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Experience</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#contact"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Contact</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
          <div className="md:hidden">
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth={0}
              viewBox="0 0 384 512"
              className="text-2xl text-gray-300"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" />
            </svg>
          </div>
        </div>
        <div
          className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4"
          id="mobile-menu"
        >
          <div className="flex flex-col space-y-4">
            <a
              href="#home"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Home</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#about"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>About</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#skills"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Skills</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#projects"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Projects</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#experience"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Experience</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#contact"
              className="relative text-white/80 transition duration-300 hover:text-purple group"
            >
              <span>Contact</span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
        </div>
      </nav>

    </>
  );
}

export default Navbar;
