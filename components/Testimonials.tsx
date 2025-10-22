
import React from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "The best skincare I've ever used. My face feels clean, hydrated, and looks visibly better. The supplements have also been a game-changer for my energy levels.",
    author: 'Mark R.',
    location: 'Fitness Coach, Austin, TX',
  },
  {
    id: 2,
    quote: "I was skeptical about a 'men's' brand, but Elysian is different. The quality is undeniable. The grooming tools are incredibly precise. Worth every penny.",
    author: 'David L.',
    location: 'Software Engineer, San Francisco, CA',
  },
  {
    id: 3,
    quote: "Finally, a brand that gets it. Simple, effective, and doesn't smell like a chemical plant. The minimalist packaging looks great on my counter too.",
    author: 'James P.',
    location: 'Architect, New York, NY',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="bg-black py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">TRUSTED BY MEN LIKE YOU</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-900 p-8 rounded-lg border border-gray-700 flex flex-col">
              <div className="flex-grow">
                <p className="text-gray-300 text-lg italic">"{testimonial.quote}"</p>
              </div>
              <div className="mt-6">
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-amber-400 text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
