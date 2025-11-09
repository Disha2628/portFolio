import React from 'react';
import { Briefcase } from './Icons';

const HeroSection = () => (
  <section id="hero" className="relative pt-32 pb-20 bg-gray-900 text-white min-h-screen flex items-center justify-center">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
        Hi, I'm <span className="text-indigo-400">Disha Dange</span>
      </h1>
      <p className="text-2xl md:text-3xl text-gray-300 font-light mb-6">
         Computer Science Engineering Sophomore
      </p>
      <div className="inline-flex items-center space-x-2 text-lg font-medium text-gray-400 bg-gray-800 p-3 rounded-xl shadow-inner">
        <Briefcase className="w-5 h-5 text-indigo-400" />
        <span>Indian Institute of Technology, Indore (IIT Indore)</span>
      </div>
      <div className="mt-10 flex justify-center space-x-4">
        <a href="#projects" className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition-transform transform hover:-translate-y-1">
          View Projects
        </a>
        <a href="#contact" className="px-6 py-3 border border-indigo-500 text-indigo-400 font-semibold rounded-lg hover:bg-indigo-900 transition-colors">
          Get In Touch
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
