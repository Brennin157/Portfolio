import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex flex-col justify-center items-center px-6">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-indigo-500 mb-6"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Sobre Mim
      </motion.h2>
      <motion.p
        className="max-w-3xl text-lg leading-relaxed text-gray-300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Sou Brenno Gomes, programador e engenheiro de software com experiência
        em desenvolvimento de soluções modernas, escaláveis e criativas. Tenho paixão
        por lógica, design de sistemas e resolução de problemas complexos, sempre
        buscando a união entre performance e elegância no código.
      </motion.p>
    </section>
  );
}