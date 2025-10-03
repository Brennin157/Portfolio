import { motion } from "framer-motion";

const timeline = [
  {
    year: "2023",
    title: "Engenheiro de Software - Empresa X",
    desc: "Desenvolvimento de sistemas escaláveis e APIs de alta performance.",
  },
  {
    year: "2021",
    title: "Desenvolvedor Frontend - Empresa Y",
    desc: "Criação de interfaces responsivas e intuitivas.",
  },
  {
    year: "2019",
    title: "Formação - Engenharia de Software",
    desc: "Bacharel em Engenharia de Software.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen px-6 py-20">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-indigo-500 mb-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Experiência & Formação
      </motion.h2>

      <div className="max-w-4xl mx-auto relative border-l-2 border-indigo-500">
        {timeline.map((item, index) => (
          <motion.div
            key={index}
            className="mb-10 ml-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <span className="absolute w-4 h-4 bg-indigo-500 rounded-full -left-2.5 mt-2"></span>
            <h3 className="text-xl font-semibold">{item.year} — {item.title}</h3>
            <p className="text-gray-400">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}