import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Layout as LayoutIcon, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6"
            >
              Building digital experiences that <span className="text-indigo-600">matter.</span>
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed"
            >
              Hi, I'm Alex. A Senior Frontend Engineer specializing in building exceptional digital experiences. 
              I focus on accessible, human-centered products.
            </motion.p>
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link 
                to="/projects"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-full text-white bg-indigo-600 hover:bg-indigo-700 md:text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-full text-indigo-700 bg-indigo-100 hover:bg-indigo-200 md:text-lg transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                Contact Me
              </Link>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full -z-10 opacity-30 pointer-events-none">
           <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
           <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
           <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>
      </section>

      {/* Skills Teaser */}
      <section className="bg-white py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-colors duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 mb-4">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Frontend Development</h3>
              <p className="text-slate-600">
                Crafting responsive, performant web applications using React, JavaScript, and Tailwind CSS.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-colors duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 mb-4">
                <LayoutIcon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">UI/UX Design</h3>
              <p className="text-slate-600">
                Designing intuitive interfaces that are aesthetically pleasing and easy to navigate.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-colors duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 mb-4">
                <Database className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Backend Integration</h3>
              <p className="text-slate-600">
                Connecting frontends to powerful APIs and services for full-stack functionality.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;