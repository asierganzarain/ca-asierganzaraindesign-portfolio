interface ExpertiseCardProps {
  title: string;
  icon: string;
}

export default function ExpertiseCard({ title, icon }: ExpertiseCardProps) {
  return (
    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-[#F08802]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#F08802]/20 hover:-translate-y-1">
      {/* Icon placeholder - using a simple visual representation */}
      <div className="w-20 h-20 bg-gradient-to-br from-[#F08802] to-[#F08802]/60 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <span className="text-4xl">{icon}</span>
      </div>
      
      {/* Title */}
      <h3 className="font-poppins text-white text-lg font-semibold">
        {title}
      </h3>
      
      {/* Accent line */}
      <div className="w-0 h-1 bg-[#F08802] group-hover:w-full transition-all duration-300 mt-4"></div>
    </div>
  );
}

