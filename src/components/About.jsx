import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div
      id="about"
      className="w-full min-h-screen bg-background text-primary py-20"
    >
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
            <div className="pb-8">
            <p className="text-4xl font-bold inline border-b-4 border-secondary/20">
                About
            </p>
            </div>

            <p className="text-xl mt-10 text-secondary">
            I am a passionate M.Tech IT student specializing in Artificial Intelligence, Computer Vision, and Full-Stack Development. 
            With a strong foundation in both research and application, I love building intelligent systems that solve real-world problems.
            </p>

            <br />

            <p className="text-xl text-secondary">
            My expertise spans across developing surveillance systems using YOLO, building robust web applications with the MERN stack, 
            and optimizing real-time video processing algorithms. I am always eager to learn new technologies and take on challenging projects.
            </p>
            
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center py-8">
                <div className="px-4 py-8 border border-white/5 bg-surface rounded-sm hover:border-white/20 transition-all duration-300 flex flex-col justify-center">
                    <p className="font-bold text-primary mb-2">AI & Computer Vision</p>
                    <p className="text-sm text-secondary">YOLO, OpenCV, SKlearn</p>
                </div>
                <div className="px-4 py-8 border border-white/5 bg-surface rounded-sm hover:border-white/20 transition-all duration-300 flex flex-col justify-center">
                    <p className="font-bold text-primary mb-2">Full-Stack Dev</p>
                    <p className="text-sm text-secondary">React, Node, Express, MongoDB</p>
                </div>
                <div className="px-4 py-8 border border-white/5 bg-surface rounded-sm hover:border-white/20 transition-all duration-300 flex flex-col justify-center">
                    <p className="font-bold text-primary mb-2">Problem Solving</p>
                    <p className="text-sm text-secondary">DSA, Research, Optimization</p>
                </div>
                <div className="px-4 py-8 border border-white/5 bg-surface rounded-sm hover:border-white/20 transition-all duration-300 flex flex-col justify-center border-accent/20">
                    <p className="font-bold text-accent mb-2">M.Tech Thesis</p>
                    <p className="text-[11px] text-secondary leading-tight italic">
                        "Quantum Techniques for enhancing utilization of cloud based resources"
                    </p>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
