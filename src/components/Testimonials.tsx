import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  title: string;
  company: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    title: "VP of Operations",
    company: "TechFlow Solutions",
    content: "Amarina transformed our hiring process completely. Angela and her team found us exceptional candidates in record time, and their fractional HR support helped us scale efficiently. Their people-first approach really shows in everything they do.",
    rating: 5
  },
  {
    name: "Michael Chen",
    title: "CEO",
    company: "GrowthLab Analytics",
    content: "Working with Neha on technical recruiting was a game-changer. Her deep understanding of both technology and talent acquisition helped us build our engineering team with exactly the right people. Highly recommend Amarina!",
    rating: 5
  },
  {
    name: "Jennifer Rodriguez",
    title: "HR Director",
    company: "Meridian Healthcare",
    content: "The campus recruiting program Amarina designed for us exceeded all expectations. They handled everything from university outreach to career fair representation, bringing us top early-career talent that's now thriving in our organization.",
    rating: 5
  }
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${
            i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-slate-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-800 animate-fade-in-up">
          What Our Clients Say
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl card animate-zoom-in group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="mb-6">
                <Quote className="w-8 h-8 text-blue-600 mb-4 transition-transform duration-300 group-hover:scale-110" />
                <p className="text-slate-600 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-slate-800">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600">{testimonial.title}</p>
                    <p className="text-sm text-blue-600 font-semibold">{testimonial.company}</p>
                  </div>
                </div>
                <StarRating rating={testimonial.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;