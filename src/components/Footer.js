import React from 'react';

const Footer = () => (
  <footer className="bg-gray-800 py-6 border-t border-gray-700">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
      &copy; {new Date().getFullYear()} Disha Dange. Built with React and Tailwind CSS.
    </div>
  </footer>
);

export default Footer;
