import React from 'react';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div
      id="home"
      className="h-screen w-full bg-background"
    >
        <div className="max-w-screen-lg mx-auto flex flex-col items-start justify-center h-full px-4 md:flex-row">
        <div className="flex flex-col justify-center h-full w-full">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-accent text-lg font-medium py-4 tracking-wide"
          >
            Hi, my name is
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-7xl font-bold text-primary leading-tight"
          >
             Pathi Sudharshan
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='text-3xl sm:text-5xl font-bold text-secondary mt-2'
          >
            I build things for the web.
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-secondary py-6 max-w-xl text-lg leading-relaxed"
          >
             Specializing in AI, Computer Vision, and Full-Stack Development. 
             M.Tech IT student at NIT Raipur passionate about building exceptional digital experiences.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className='flex gap-4 mt-2'
          >
            <a 
                href="#projects" 
                className="group text-background bg-primary px-8 py-3 my-2 flex items-center rounded-sm font-medium hover:bg-white/90 transition-all duration-300"
            >
              Check my work
              <span className="group-hover:translate-x-1 duration-300">
                <MdOutlineKeyboardArrowRight size={25} className="ml-2" />
              </span>
            </a>
            <a 
                href="https://drive.google.com/file/d/18Wm7uoy8c-WYaCrB9ZE2AjbnIbxlrTgG/view?usp=sharing" 
                target="_blank"
                rel="noopener noreferrer"
                className="group text-primary px-8 py-3 my-2 flex items-center rounded-sm border border-primary font-medium hover:bg-primary/10 transition-all duration-300"
            >
              Resume
            </a>
          </motion.div>
          
           <div className='flex gap-6 mt-8 text-secondary'>
             <a href="https://github.com/Pathi345" target="_blank" rel="noopener noreferrer" className='hover:text-primary transition-all hover:scale-110 duration-200'><FaGithub size={28}/></a>
             <a href="https://linkedin.com/in/pathi-sudharshan" target="_blank" rel="noopener noreferrer" className='hover:text-primary transition-all hover:scale-110 duration-200'><FaLinkedin size={28}/></a>
           </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
