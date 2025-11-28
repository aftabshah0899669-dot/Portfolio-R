import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const projectsData = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online retailers featuring real-time data visualization using Recharts and D3.",
    tags: ["React", "JavaScript", "Tailwind", "D3.js"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management tool inspired by Kanban boards, supporting drag-and-drop functionality and team workspaces.",
    tags: ["React", "Redux", "Node.js", "Socket.io"],
    imageUrl: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=2632&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "Weather Forecast SaaS",
    description: "A location-based weather forecasting application providing detailed climate data for agriculture professionals.",
    tags: ["Vue", "OpenWeatherMap API", "Chart.js"],
    imageUrl: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=2565&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 4,
    title: "Social Media Aggregator",
    description: "Connects multiple social media feeds into a single, unified stream for content creators to manage their online presence.",
    tags: ["React", "GraphQL", "Apollo", "AWS"],
    imageUrl: "https://images.unsplash.com/photo-1611926653458-09294b3019dc?q=80&w=2670&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 5,
    title: "Health & Fitness Tracker",
    description: "Mobile-first web application for tracking workouts, nutrition, and personal health goals with progress visualization.",
    tags: ["React Native", "Firebase", "PWA"],
    imageUrl: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2574&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 6,
    title: "AI Image Generator Interface",
    description: "A custom UI for generating images using stable diffusion models, featuring gallery management and prompt history.",
    tags: ["React", "Python", "FastAPI"],
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    demoUrl: "#",
    repoUrl: "#"
  }
];

const Projects = () => {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            A selection of my recent work, from web applications to experimental tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group border border-slate-100"
            >
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white font-medium text-sm">View Details</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 flex-grow text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-100">
                  <a href={project.demoUrl} className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Live Demo
                  </a>
                  <a href={project.repoUrl} className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-700">
                    <Github className="w-4 h-4 mr-1" />
                    Source
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;