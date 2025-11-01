import Navbar from '@/components/Navbar';
import ExpertiseCard from '@/components/ExpertiseCard';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080A37]">
      <Navbar />
      
      {/* Hero Section */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content */}
          <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
            <div className="space-y-6 mb-16">
              <h1 className="font-space-mono text-5xl md:text-7xl font-bold text-white">
                Hi!
                <br />
                I&apos;m Asier Ganzarain
              </h1>
              <p className="font-poppins text-xl md:text-2xl text-white/80 font-light">
                UX/UI - HMI Designer & AI Maker
              </p>
            </div>

            {/* Expertise Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mb-16">
              <ExpertiseCard title="UX/UI Design" icon="🎨" />
              <ExpertiseCard title="AI Maker" icon="🤖" />
              <ExpertiseCard title="Product Design" icon="📱" />
              <ExpertiseCard title="Graphic Design" icon="✨" />
            </div>

            {/* Feature Projects Button */}
            <a
              href="#feature-projects"
              className="inline-flex items-center gap-3 bg-[#F08802] hover:bg-[#F08802]/90 text-[#080A37] font-poppins font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#F08802]/30 group"
            >
              Feature Projects
              <svg
                className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>
          </div>
        </div>
      </main>

      {/* Feature Projects Section */}
      <section id="feature-projects" className="py-20 px-6 bg-[#080A37]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-space-mono text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Feature Projects
          </h2>
          <div className="w-24 h-1 bg-[#F08802] mx-auto mb-12"></div>
          
          {/* Placeholder for projects */}
          <div className="text-center text-white/60 font-poppins">
            <p className="text-lg">Projects showcase coming soon...</p>
          </div>
        </div>
      </section>
    </div>
  );
}
