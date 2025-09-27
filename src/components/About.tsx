import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-800 animate-fade-in-up">
            Who We Are
          </h2>
          
          <div className="space-y-6 text-lg leading-relaxed text-slate-600 animate-fade-in-up animation-delay-200">
            <p className="animate-fade-in-left animation-delay-200">
              Amarina Search Partners is a Nashville, TN based boutique firm specializing in both recruiting and HR solutions, serving clients nationwide. We combine deep expertise in talent acquisition with hands-on HR support to help growing organizations build strong teams, support employees, and navigate change with confidence.
            </p>
            
            <p className="animate-fade-in-right animation-delay-400">
              We take a flexible, people-first approach, designing solutions around your business, your culture, and your goals rather than relying on rigid models or one-size-fits-all contracts. From fractional and contingency recruiting to campus hiring and tailored HR services, we partner with companies to provide high-touch, scalable, and cost-effective support that meets the unique needs of each client.
            </p>
            
            <p className="animate-fade-in-left animation-delay-600">
              Our work goes beyond simply filling roles. We help organizations create efficient HR processes, streamline operations, and provide support where it's needed most, all while maintaining a focus on people and culture. Whether it's recruiting top talent or providing on-demand HR services, our goal is to make HR and recruiting simple, strategic, effective, and cost-conscious.
            </p>
            
            <p className="animate-fade-in-right animation-delay-800">
              At Amarina, we believe people are at the heart of every successful business. By combining strategic insight with practical, hands-on support, we deliver solutions that are human, accessible, cost-effective, and results-driven, so organizations can focus on what they do best while we help their teams thrive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;