import { motion } from "framer-motion";
import avatar from "../assets/avatar.png";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center">
      <motion.img
        src={avatar}
        alt="Brenno Gomes"
        className="w-40 h-40 rounded-full border-4 border-indigo-500 shadow-lg"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />
      <motion.h1
        className="text-4xl md:text-6xl font-bold mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Olá, eu sou <span className="text-indigo-500">Brenno Gomes</span>
      </motion.h1>
      <p className="mt-4 text-lg max-w-xl">
        Programador e Engenheiro de Software apaixonado por criar soluções criativas e eficientes.
      </p>
      <div className="mt-6 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-indigo-500 rounded-xl font-semibold hover:bg-indigo-600 transition"
        >
          Ver Projetos
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-indigo-500 rounded-xl font-semibold hover:bg-indigo-500 hover:text-white transition"
        >
          Entrar em Contato
        </a>
      </div>
    </section>
  );
}