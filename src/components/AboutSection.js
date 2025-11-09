import React from 'react';
import { User } from './Icons';

const AboutSection = () => (
  <section id="about" className="py-20 bg-gray-800 text-white border-t border-gray-700">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400 flex items-center justify-center">
        <User className="w-8 h-8 mr-3" /> About Me
      </h2>
      <div className="max-w-3xl mx-auto text-lg space-y-6 text-gray-300">
        <p>
          I am **Disha Dange**, a passionate and driven 2nd-year BTech student in **Computer Science and Engineering** at **IIT Indore**. My academic journey is focused on building robust and scalable software solutions.
        </p>
        <p>
          I specialize in **Full-Stack Web Development**, where I enjoy transforming complex requirements into seamless, user-friendly digital experiences. I am constantly expanding my expertise in modern frameworks and database technologies to deliver high-quality, efficient code.
        </p>
        <p>
          I am eager to leverage my theoretical knowledge and practical project experience in real-world challenges, consistently striving for technical excellence and innovative problem-solving.
        </p>
      </div>
    </div>
  </section>
);

export default AboutSection;
