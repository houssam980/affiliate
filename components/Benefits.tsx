
import React from 'react';
import type { Benefit } from '../types';
import LeafIcon from './icons/LeafIcon';
import BeakerIcon from './icons/BeakerIcon';
import BoltIcon from './icons/BoltIcon';
import GlobeIcon from './icons/GlobeIcon';

const benefits: Benefit[] = [
  {
    icon: LeafIcon,
    title: 'Premium Ingredients',
    description: 'We source only the highest quality, natural ingredients proven to deliver results without compromise.',
  },
  {
    icon: BeakerIcon,
    title: 'Science-Backed Formulas',
    description: 'Our products are developed by experts and rigorously tested for safety and efficacy.',
  },
  {
    icon: BoltIcon,
    title: 'Peak Performance',
    description: 'Engineered to optimize your physical and mental performance, helping you achieve your goals.',
  },
  {
    icon: GlobeIcon,
    title: 'Ethically Sourced',
    description: 'Committed to sustainable practices and cruelty-free production from start to finish.',
  },
];

const BenefitCard: React.FC<{ benefit: Benefit }> = ({ benefit }) => (
  <div className="text-center p-6 bg-gray-800 rounded-lg border border-gray-700 transform hover:-translate-y-2 transition-transform duration-300">
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gray-900 mx-auto mb-4">
      <benefit.icon className="h-6 w-6 text-amber-400" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
    <p className="text-gray-400">{benefit.description}</p>
  </div>
);

const Benefits: React.FC = () => {
  return (
    <section className="bg-gray-900 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">THE ELYSIAN DIFFERENCE</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Beyond the surface. We build confidence from the inside out.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
