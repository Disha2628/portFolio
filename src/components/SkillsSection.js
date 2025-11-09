import React from 'react';
import { Code, Zap } from './Icons';

const SkillsSection = () => {
  const skills = [
    { name: 'React.js', icon: 'react' },
    { name: 'Node.js & Express', icon: 'node' },
    { name: 'MongoDB / SQL', icon: 'db' },
    { name: 'Javascript', icon: 'js' },
    { name: 'Tailwind CSS', icon: 'tailwind' },
    { name: 'Git & GitHub', icon: 'git' },
    { name: 'Data Structures & Algorithms (DSA)', icon: 'dsa' },
    { name: 'Database Management', icon: 'dbs' },
  ];

  const skillIcons = {
    dbs: <Code className="w-6 h-6 text-yellow-400" />,
    react: <Zap className="w-6 h-6 text-blue-400" />,
    node: <Code className="w-6 h-6 text-green-400" />,
    db: <Code className="w-6 h-6 text-red-400" />,
    js: <Code className="w-6 h-6 text-orange-400" />,
    tailwind: <Zap className="w-6 h-6 text-cyan-400" />,
    git: <Code className="w-6 h-6 text-gray-400" />,
    dsa: <Zap className="w-6 h-6 text-purple-400" />,
  };

  return (
    <section id="skills" className="py-20 bg-gray-900 text-white border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400 flex items-center justify-center">
          <Zap className="w-8 h-8 mr-3" /> Technical Skills
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div key={skill.name} className="bg-gray-800 p-6 rounded-xl shadow-xl transition-transform transform hover:scale-105 hover:shadow-indigo-500/50 flex flex-col items-center text-center">
              <div className="mb-3">
                {skillIcons[skill.icon]}
              </div>
              <p className="text-lg font-medium text-gray-200">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
