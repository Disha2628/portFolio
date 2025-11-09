import React from 'react';

const ContactSection = () => (
  <section id="contact" className="py-20 bg-gray-900 text-white border-t border-gray-700">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl font-bold mb-6 text-indigo-400">
        Let's Connect
      </h2>
      <p className="text-xl text-gray-300 mb-8">
        I'm currently seeking opportunities and collaborations. Feel free to reach out!
      </p>
      <div className="flex justify-center space-x-6">
        <a href="mailto:dishadange2603@gmail.com" className="text-lg text-gray-300 hover:text-indigo-400 transition-colors">
          Email
        </a>
        <a href="https://www.linkedin.com/in/disha-dange-b1741832b/" target="_blank" rel="noopener noreferrer" className="text-lg text-gray-300 hover:text-indigo-400 transition-colors">
          LinkedIn
        </a>
        <a href="https://github.com/Disha2628" target="_blank" rel="noopener noreferrer" className="text-lg text-gray-300 hover:text-indigo-400 transition-colors">
          GitHub
        </a>
      </div>
    </div>
  </section>
);

export default ContactSection;
