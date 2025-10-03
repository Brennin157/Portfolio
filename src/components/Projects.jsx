import { motion } from "framer-motion";

const projects = [
  {
    title: "Sistema de Gestão",
    desc: "Aplicação full-stack para gerenciar tarefas e equipes.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://github.com/",
  },
  {
    title: "Dashboard Financeiro",
    desc: "Dashboard interativo para visualização de métricas.",
    tech: ["React", "Tailwind", "Chart.js"],
    link: "https://github.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-indigo-500 mb-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Projetos
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {projects.map((proj, index) => (
          <motion.div
            key={index}
            className="bg-gray-900 rounded-xl shadow-md p-6 hover:scale-105 transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
            <p className="text-gray-400 mb-4">{proj.desc}</p>
            <p className="text-sm mb-4">Tecnologias: {proj.tech.join(", ")}</p>
            <a href={proj.link} target="_blank" className="text-indigo-400 hover:underline">
              Ver mais →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}