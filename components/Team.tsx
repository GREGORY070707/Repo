import React from 'react';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  expertise: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "SARAH CHEN",
    role: "LEAD DESIGNER",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    expertise: "Brand Identity & Visual Systems"
  },
  {
    name: "MARCUS JOHNSON",
    role: "TECHNICAL LEAD",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    expertise: "Full-Stack Architecture"
  },
  {
    name: "EMMA WILLIAMS",
    role: "PRODUCT DESIGNER",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    expertise: "UX Research & Strategy"
  },
  {
    name: "DAVID MARTINEZ",
    role: "CREATIVE DIRECTOR",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    expertise: "Motion & Interactive Design"
  }
];

const Team: React.FC = () => {
  return (
    <section className="py-32 px-8 bg-[#050505] border-t border-white/5" id="team">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="mb-24">
          <h2 className="text-[#FF4D00] font-black tracking-[0.6em] text-xs uppercase mb-8">
            THE OPERATORS
          </h2>
          <h3 className="text-7xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter uppercase">
            Elite <br />
            <span className="text-stroke">Execution.</span>
          </h3>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-6 border border-white/5">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 z-20 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-white/80 text-sm font-light leading-relaxed">
                    {member.expertise}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2">
                <h4 className="text-2xl font-black text-white uppercase tracking-tighter group-hover:text-[#FF4D00] transition-colors duration-300">
                  {member.name}
                </h4>
                <p className="text-[#FF4D00] text-xs uppercase tracking-[0.4em] font-black">
                  {member.role}
                </p>
              </div>

              {/* Decorative Line */}
              <div className="mt-6 h-[1px] bg-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-0 bg-[#FF4D00] group-hover:w-full transition-all duration-700 ease-out"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-32 text-center border-t border-white/5 pt-24">
          <p className="text-gray-500 text-xl font-light italic mb-8 max-w-2xl mx-auto">
            "We don't just build agencies. We architect empires. Every operator on this team has scaled their own ventures past 7 figures."
          </p>
          <a
            href="#join"
            className="bracket-link text-xl text-white group inline-block focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded"
            aria-label="Join the elite team"
          >
            <span className="bracket bracket-left" aria-hidden="true">(</span>
            <span className="group-hover:text-[#FF4D00] transition-colors duration-200 uppercase">
              JOIN THE ELITE
            </span>
            <span className="bracket bracket-right" aria-hidden="true">)</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Team;
