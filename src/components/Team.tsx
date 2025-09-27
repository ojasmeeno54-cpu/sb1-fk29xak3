import React from 'react';

interface TeamMember {
  name: string;
  title: string;
  bio: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Angela Farkas",
    title: "Founder & Managing Partner",
    bio: "Angela has 15+ years in HR, recruiting, and talent strategy. She founded Amarina to deliver flexible, values-driven support, with expertise in executive recruiting, campus programs, and HR operations.",
    image: "/angela farkas image .webp"
  },
  {
    name: "Neha Shishodia",
    title: "Technical Recruiter",
    bio: "Neha brings 8+ years of IT and software development experience. She specializes in data analysis, cloud migration, and stakeholder engagement, now applying her expertise to help organizations hire the right technical talent.",
    image: "/Neha+Shishodia+Profile+Pic.webp"
  }
];

const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-800 animate-fade-in-up">
          Our Team
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl card animate-fade-in-left group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-center mb-6">
                <div className="image-hover w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover animate-image-reveal"
                  />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-semibold text-lg">
                  {member.title}
                </p>
              </div>
              <p className="text-slate-600 leading-relaxed text-center">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;