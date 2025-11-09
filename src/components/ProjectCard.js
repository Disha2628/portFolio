import React from 'react';

// ProjectCard now accepts liveLink and githubLink and uses anchor tags for proper linking
const ProjectCard = ({ title, description, stack, liveLink, githubLink }) => (
    <div className="bg-gray-800 p-6 rounded-xl shadow-xl hover:shadow-indigo-500/50 transition-shadow duration-300 border border-gray-700 flex flex-col h-full">
      <h3 className="text-2xl font-semibold text-indigo-400 mb-3">{title}</h3>
      <p className="text-gray-400 flex-grow mb-4">{description}</p>
      <div className="mt-auto">
        <p className="text-sm font-medium text-gray-300 mb-2">Key Stack:</p>
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span key={tech} className="px-3 py-1 text-xs font-semibold bg-gray-700 text-indigo-300 rounded-full">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-4 flex space-x-3">
          {/* Using <a> tags for proper navigation */}
          <a href={liveLink} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium cursor-pointer">
            View Live
          </a>
          <a href={githubLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm font-medium cursor-pointer">
            GitHub
          </a>
        </div>
      </div>
    </div>
);

export default ProjectCard;
