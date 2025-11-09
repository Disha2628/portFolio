import React from 'react';
import { Code } from './Icons';
import ProjectCard from './ProjectCard';

const ProjectsSection = () => {
    const projects = [
      {
        title: "Code Compiler and Practice Platform",
        description: "A full-stack platform built with Vite/React for dynamic code editing and Express/Node.js backend. Crucially uses **Docker containers** for sandboxed, secure, and multi-language execution (C++, Python) of user-submitted code, simulating a real competitive programming environment.",
        stack: ["React", "Vite", "Express", "Node.js", "Docker", "Tailwind CSS"],
        liveLink: "#", // Placeholder
        githubLink: "https://github.com/Disha2628/CodeCompiler_and_Practice_Platform", // Updated link
      },
      {
        title: "AR House Designer — SD07",
        description: "An advanced, web-based AR application for interior design, allowing users to place and visualize 3D furniture models directly in their space via mobile browser. Features include non-immersive AR using **<model-viewer>** and real-world **AR measurement** using **WebXR/Three.js** for distance calculation.",
        stack: ["React.js", "WebXR", "Three.js", "model-viewer", "Bootstrap", "Vercel"],
        liveLink: "https://ar-house-app.vercel.app/", 
        githubLink: "https://github.com/SA0806/AR-House-App", 
      },
    ];
  
    return (
      <section id="projects" className="py-20 bg-gray-800 text-white border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400 flex items-center justify-center">
            <Code className="w-8 h-8 mr-3" /> Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
          <p className="text-center text-gray-400 mt-12 text-lg">
            These projects showcase my ability to handle both frontend and backend development for complex web applications.
          </p>
        </div>
      </section>
    );
};

export default ProjectsSection;
