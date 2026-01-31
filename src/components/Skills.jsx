import { 
    FaPython, FaJs, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaDatabase, 
    FaBrain, FaCamera, FaCode, FaTerminal, FaServer, FaCogs, FaBoxOpen
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const Skills = () => {

    const skillCategories = [
        {
            title: "Languages",
            skills: [
                { name: "C++", icon: <FaCode className="text-blue-500"/> },
                { name: "Python", icon: <FaPython className="text-yellow-400"/> },
                { name: "JavaScript", icon: <FaJs className="text-yellow-500"/> },
                { name: "SQL", icon: <FaDatabase className="text-green-600"/> },
                { name: "HTML/CSS", icon: <div className="flex gap-1"><FaHtml5 className="text-orange-500"/><FaCss3Alt className="text-blue-500"/></div> },
            ]
        },
        {
            title: "Frameworks & Libraries",
            skills: [
                { name: "ReactJS", icon: <FaReact className="text-cyan-400"/> },
                { name: "Node.js", icon: <FaNodeJs className="text-green-500"/> },
                { name: "Express.js", icon: <FaServer className="text-gray-400"/> },
                { name: "Pandas", icon: <FaCogs className="text-blue-400"/> },
                { name: "Scikit-Learn", icon: <FaBrain className="text-orange-500"/> },
                { name: "OpenCV", icon: <FaCamera className="text-green-400"/> },
            ]
        },
        {
            title: "Databases & Tools",
            skills: [
                { name: "MongoDB", icon: <FaDatabase className="text-green-500"/> },
                { name: "MSSQL", icon: <FaDatabase className="text-red-500"/> },
                { name: "Pinecone", icon: <FaBoxOpen className="text-blue-300"/> },
                { name: "Git/GitHub", icon: <FaGitAlt className="text-orange-600"/> },
                { name: "Postman", icon: <FaTerminal className="text-orange-400"/> },
                { name: "VS Code", icon: <FaCode className="text-blue-400"/> },
            ]
        }
    ];

  return (
    <div
      id="skills"
      className="bg-background w-full min-h-screen text-primary py-20"
    >
      <div className="max-w-screen-lg mx-auto p-4 flex flex-col justify-center w-full h-full">
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
            <div className="pb-8">
                <p className="text-4xl font-bold border-b-4 border-secondary/20 p-2 inline">
                    Skills
                </p>
                <p className="py-6 text-secondary">Categorized technical expertise</p>
            </div>

            <div className="space-y-12">
                {skillCategories.map((category, index) => (
                    <div key={index}>
                        <h3 className="text-2xl font-bold mb-6 text-primary tracking-tight">{category.title}</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                            {category.skills.map((skill, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="py-4 border border-white/5 bg-surface rounded-sm hover:border-white/20 transition-all duration-300 flex flex-col items-center justify-center gap-3"
                                >
                                    <div className="text-3xl">{skill.icon}</div>
                                    <p className="text-xs font-medium text-secondary uppercase tracking-widest">{skill.name}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
