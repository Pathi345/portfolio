import React from 'react';
import { FaTrophy } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Achievements = () => {
    const achievements = [
        "YOLO fire detection mAP@50 score of 52.3",
        "Optimized real-time video processing for low-latency surveillance",
        "Implemented secure authentication using JWT & bcrypt in various apps",
        "Top performer in Data Structures & Analysis at DSATM",
    ];

  return (
    <div
      name="achievements"
      className="w-full bg-background text-primary py-20"
    >
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col w-full h-full">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
            <div className="pb-8">
            <p className="text-4xl font-bold inline border-b-4 border-secondary/20">
                Achievements
            </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-10">
                {achievements.map((item, index) => (
                    <motion.div 
                        key={index} 
                        whileHover={{ scale: 1.02 }}
                        className="flex items-start gap-4 p-6 bg-surface border border-white/5 rounded-sm hover:border-white/20 transition-all"
                    >
                        <div className="p-3 text-secondary">
                            <FaTrophy size={20} />
                        </div>
                        <div>
                            <p className="text-lg text-primary/90">{item}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Achievements;
