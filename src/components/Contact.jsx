import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen px-6 py-20 text-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-indigo-500 mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Contato
      </motion.h2>

      <form
        action="https://formspree.io/f/mayvlzjo"
        method="POST"
        className="max-w-lg mx-auto flex flex-col gap-4"
      >
        <input type="text" name="name" placeholder="Seu nome" required className="p-3 rounded bg-gray-800 border border-gray-700" />
        <input type="email" name="email" placeholder="Seu email" required className="p-3 rounded bg-gray-800 border border-gray-700" />
        <textarea name="message" placeholder="Sua mensagem" required className="p-3 rounded bg-gray-800 border border-gray-700"></textarea>
        <button type="submit" className="bg-indigo-500 hover:bg-indigo-600 py-3 rounded font-semibold">Enviar</button>
      </form>

      <div className="flex justify-center gap-6 mt-8">
        <a href="mailto:email@email.com" className="text-2xl text-indigo-400"><FaEnvelope /></a>
        <a href="https://wa.me/55000000000" className="text-2xl text-indigo-400"><FaWhatsapp /></a>
        <a href="https://linkedin.com" className="text-2xl text-indigo-400"><FaLinkedin /></a>
        <a href="https://github.com" className="text-2xl text-indigo-400"><FaGithub /></a>
      </div>
    </section>
  );
}