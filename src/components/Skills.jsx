import { motion } from "framer-motion";
import { FaPython, FaJs, FaReact, FaNodeJs, FaHtml5, FaCss3Alt } from "react-icons/fa";

const skills = [
  { icon: <FaPython size={50} />, name: "Python" },
  { icon: <FaJs size={50} />, name: "JavaScript" },
  { icon: <FaHtml5 size={50} />, name: "HTML5" },
  { icon: <FaCss3Alt size={50} />, name: "CSS3" },
  { icon: <FaReact size={50} />, name: "React" },
  { icon: <FaNodeJs size={50} />, name: "Node.js" },
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen px-6 py-20 text-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-indigo-500 mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Habilidades Técnicas
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="text-indigo-400 mb-2">{skill.icon}</div>
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}