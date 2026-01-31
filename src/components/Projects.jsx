import React, { useState } from 'react';
import { FaGithub, FaStar, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  // Local static projects data for full control
  const projects = [
    {
      id: 1,
      name: "Fire Detection & Surveillance System",
      category: "AI/ML",
      language: "Python",
      stars: 0,
      githubUrl: "https://github.com/Pathi345/Fire-Detection-Surveillance",
      points: [
        "Real-time fire detection using YOLO with CBAM attention, achieving a mAP@50 of 52.3",
        "Integrated channel and spatial attention mechanisms (CBAM) to reduce false positives",
        "Low-latency live video processing pipeline using OpenCV for continuous monitoring",
        "Automated alerting system using Mailgun API for rapid emergency response"
      ]
    },
    {
      id: 2,
      name: "CineMatch – Hybrid Movie Recommendation & Semantic Search System",
      category: "AI/ML",
      language: "Python",
      stars: 0,
      githubUrl: "https://github.com/Pathi345/recommender-",
      points: [
        "Hybrid movie recommendation system using Bag of Words and cosine similarity",
        "TF-IDF-based semantic search with Pinecone vector database for scalable retrieval",
        "Robust text feature engineering pipeline for high-performance similarity computation",
        "Interactive Flask web application with optimized batch vector processing"
      ]
    },
    {
      id: 3,
      name: "Movie Recommendation System (Cosine Similarity)",
      category: "AI/ML",
      language: "Python",
      stars: 0,
      githubUrl: "https://github.com/Pathi345/Movie-Recommendation-System",
      points: [
        "Movie recommendation system implementation using cosine similarity",
        "User preference analysis using Python and Pandas",
        "Interactive and responsive dashboard interface",
        "TMDB API integration for project data enrichment"
      ]
    },
    {
      id: 4,
      name: "Real-Time Chat Application",
      category: "Web",
      language: "JavaScript",
      stars: 0,
      githubUrl: "https://github.com/Pathi345/Real-Time-Chat-Application",
      points: [
        "Full-stack MERN application with Socket.io for instant message delivery",
        "Secure JWT-based authentication for user sessions and protected routes",
        "RESTful APIs with Node.js and Express.js using MongoDB for persistent storage",
        "Responsive UI built with React, Tailwind CSS, and DaisyUI with Zustand state management"
      ]
    },
    {
      id: 5,
      name: "OpenAlex ETL Data Pipeline",
      category: "Data",
      language: "Python",
      stars: 0,
      githubUrl: "https://github.com/Pathi345/OpenAlex-ETL",
      points: [
        "Engineered a robust ETL pipeline to extract/normalize data from the OpenAlex API",
        "Processed over 150 works and 4,000+ related relational records",
        "Implemented a fully normalized schema in PostgreSQL to handle many-to-many relationships",
        "Conflict-safe loading logic to handle repeated data ingestion and maintain consistency"
      ]
    }
  ];

  const filteredProjects = projects.filter(p => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  return (
    <div
      id="projects"
      className="bg-background w-full text-primary md:min-h-screen py-20"
    >
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 border-secondary/20">
            Projects
          </p>
          <p className="py-6 text-secondary">A collection of my recent technical projects</p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
            {['All', 'AI/ML', 'Web', 'Data'].map((cat) => (
                <button 
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded-sm transition-all duration-300 ${filter === cat ? 'bg-primary text-background font-bold' : 'bg-surface text-secondary hover:bg-white/10 border border-white/5'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        <motion.div 
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div 
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key={project.id} 
                className="border border-white/5 bg-surface rounded-sm hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className='p-6 h-full flex flex-col'>
                  <div className='flex justify-between items-start mb-4'>
                        <h3 className="text-lg font-bold text-primary break-words tracking-tight leading-tight group-hover:text-accent duration-300">{project.name}</h3>
                        {project.stars > 0 && <span className='flex items-center text-secondary text-sm gap-1 shrink-0 ml-2'><FaStar className="text-yellow-500/80"/> {project.stars}</span>}
                  </div>
                  
                  <ul className="space-y-2 mb-6 flex-grow">
                      {project.points.map((point, i) => (
                          <li key={i} className="text-xs text-secondary flex items-start gap-2 leading-relaxed">
                              <span className="text-primary mt-1 opacity-50">•</span>
                              {point}
                          </li>
                      ))}
                  </ul>

                  <div className='flex flex-wrap gap-2 mb-2'>
                       {project.language && <span className='text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 px-2 py-1 rounded-sm text-secondary font-medium'>{project.language}</span>}
                       <span className='text-[10px] uppercase tracking-wider bg-accent/5 border border-accent/10 px-2 py-1 rounded-sm text-accent font-medium'>{project.category}</span>
                  </div>
              </div>
              
              <div className="flex items-center justify-center p-4 border-t border-white/5 group-hover:bg-white/5 transition-colors">
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="w-full text-center flex items-center justify-center gap-2 text-secondary hover:text-primary transition-all duration-300 transform font-medium">
                    <FaGithub /> View Code
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
