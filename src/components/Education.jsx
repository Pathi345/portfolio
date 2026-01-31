import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Education = () => {
    
    const education = [
        {
            id: 1,
            degree: "M.Tech in Information Technology",
            institution: "National Institute of Technology, Raipur",
            duration: "2024 – 2026",
            score: "CGPA: 7.6",
            thesis: "Quantum Techniques for enhancing utilization of cloud based resources"
        },
        {
            id: 2,
            degree: "B.E in Computer Science and Engineering",
            institution: "Dayananda Sagar Academy of Technology and Management, Bangalore",
            duration: "2019 – 2023",
            score: "CGPA: 7.93"
        },
        {
            id: 3,
            degree: "Intermediate (Class XII)",
            institution: "Sri Chaitanya Junior Kalasala, Andhra Pradesh",
            duration: "2017 – 2019",
            score: "CGPA: 9.6"
        }
    ]

  return (
    <div
      id="education"
      className="bg-background w-full min-h-screen text-primary py-20"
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
                Education
            </p>
            <p className="py-6 text-secondary">My academic journey</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {education.map(({id, degree, institution, duration, score, thesis}) => (
                    <motion.div 
                        key={id} 
                        whileHover={{ scale: 1.02 }}
                        className={`shadow-none border border-white/10 hover:border-white/30 duration-300 py-8 rounded-sm bg-surface flex flex-col items-center justify-center p-6`}
                    >
                        <FaGraduationCap size={44} className='mb-4 text-secondary opacity-80'/>
                        <h3 className="text-xl font-bold text-center tracking-tight leading-tight">{degree}</h3>
                        <p className="text-secondary text-center mt-2 font-medium">{institution}</p>
                        <p className="text-secondary/60 text-sm mt-1">{duration}</p>
                        <p className="text-primary font-bold mt-2">{score}</p>
                        {thesis && (
                            <div className="mt-4 pt-4 border-t border-white/5 w-full text-center">
                                <p className="text-xs text-secondary/50 uppercase tracking-widest font-bold mb-1">Thesis</p>
                                <p className="text-sm text-secondary italic leading-snug">"{thesis}"</p>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Education;
