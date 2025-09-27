import React from 'react';
import { Users, Target, GraduationCap, HandHeart, Settings, ArrowRight } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  iconBg: string;
}

const services: Service[] = [
  {
    icon: <Users className="w-8 h-8 text-white" />,
    title: "Fractional Recruiting",
    description: "Get dedicated recruiting support on your schedule — sourcing, screening, and coordinating candidates with high-touch service and no long-term contracts.",
    gradient: "from-blue-500 to-blue-600",
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600"
  },
  {
    icon: <Target className="w-8 h-8 text-white" />,
    title: "Contingent Recruiting",
    description: "Pay only when a hire is made, with expert sourcing, vetted candidates, and a streamlined process.",
    gradient: "from-purple-500 to-purple-600",
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600"
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-white" />,
    title: "Campus Recruiting",
    description: "Full-service campus hiring management — outreach, events, and representation at career fairs to secure top early-career talent.",
    gradient: "from-emerald-500 to-emerald-600",
    iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600"
  },
  {
    icon: <HandHeart className="w-8 h-8 text-white" />,
    title: "Outplacement Services",
    description: "One-on-one support for departing employees including resumes, LinkedIn optimization, and coaching, while reinforcing your employer brand.",
    gradient: "from-orange-500 to-orange-600",
    iconBg: "bg-gradient-to-br from-orange-500 to-orange-600"
  },
  {
    icon: <Settings className="w-8 h-8 text-white" />,
    title: "Fractional HR",
    description: "Flexible HR support for onboarding, compliance, employee relations, and benefits administration without the cost of a full-time hire.",
    gradient: "from-teal-500 to-teal-600",
    iconBg: "bg-gradient-to-br from-teal-500 to-teal-600"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-100 rounded-full opacity-20 animate-float animation-delay-400"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-100 rounded-full opacity-10 animate-float animation-delay-800"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6 animate-fade-in-up">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
            Our Expertise
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up animation-delay-200">
            <span className="bg-gradient-to-r from-slate-800 via-blue-800 to-slate-800 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400">
            Comprehensive recruiting and HR solutions designed to scale with your business needs
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in-up overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`}></div>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-blue-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-[1px]">
                <div className="w-full h-full bg-white rounded-2xl"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`${service.iconBg} w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  {service.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-slate-900 transition-colors duration-300">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-slate-600 leading-relaxed mb-6 group-hover:text-slate-700 transition-colors duration-300">
                  {service.description}
                </p>
                
                {/* Learn More Link */}
                <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                  <span className="mr-2">Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
              
              {/* Hover effect particles */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping animation-delay-200 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up animation-delay-800">
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group">
            <span>Ready to Get Started?</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;