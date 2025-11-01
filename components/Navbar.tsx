import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080A37]/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#F08802] rounded-lg flex items-center justify-center font-bold text-[#080A37] text-xl transition-transform group-hover:scale-105">
              ag
            </div>
            <span className="font-space-mono text-white text-lg hidden sm:block">
              asierganzarain.design
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8 font-poppins">
            <Link 
              href="#about" 
              className="text-white/80 hover:text-[#F08802] transition-colors text-sm md:text-base"
            >
              About
            </Link>
            <Link 
              href="#projects" 
              className="text-white/80 hover:text-[#F08802] transition-colors text-sm md:text-base"
            >
              Projects
            </Link>
            <Link 
              href="#contact" 
              className="text-white/80 hover:text-[#F08802] transition-colors text-sm md:text-base"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

