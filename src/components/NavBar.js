import React from 'react';

const NavBar = () => {
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-sm shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <a href="#" className="text-xl font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
          Disha Dange
        </a>
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="text-gray-300 hover:text-indigo-400 transition-colors text-sm font-medium">
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
