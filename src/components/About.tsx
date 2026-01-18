"use client";
import { motion } from "framer-motion";
import { FaRocket, FaGamepad, FaBriefcase } from "react-icons/fa";

export const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass p-8 md:p-12 rounded-3xl"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center md:text-left">Sobre <span className="text-gradient">mí</span></h2>

                    <div className="grid md:grid-cols-3 gap-12 items-center">
                        <div className="md:col-span-2 space-y-6 text-gray-300 leading-relaxed">
                            <p className="text-xl">
                                Soy <b className="text-white">Egresado de Ingeniería de Sistemas</b> de la Universidad Toribio Rodríguez De Mendoza.
                                Me especializo en crear soluciones integrales y escalables, con un enfoque en calidad y rendimiento.
                            </p>

                            <ul className="space-y-4 mt-6">
                                <li className="flex items-start gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                                    <FaRocket className="text-primary text-2xl mt-1" />
                                    <div>
                                        <strong className="block text-white">Stack Principal</strong>
                                        <span>Spring Boot, Next.js y PostgreSQL.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                                    <FaGamepad className="text-secondary text-2xl mt-1" />
                                    <div>
                                        <strong className="block text-white">Experiencia Previa</strong>
                                        <span>Desarrollo de videojuegos y aplicaciones móviles.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                                    <FaBriefcase className="text-purple-400 text-2xl mt-1" />
                                    <div>
                                        <strong className="block text-white">Actualmente</strong>
                                        <span>Trabajando en sistemas de gestión empresarial.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="flex items-center justify-center">
                            <div className="grid grid-cols-2 gap-4 w-full">
                                <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/5 hover:border-primary/30 transition-all">
                                    <div className="text-4xl font-bold text-primary mb-2">2+</div>
                                    <div className="text-sm text-gray-400">Años Exp.</div>
                                </div>
                                <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/5 hover:border-secondary/30 transition-all">
                                    <div className="text-4xl font-bold text-secondary mb-2">5+</div>
                                    <div className="text-sm text-gray-400">Proyectos</div>
                                </div>
                                <div className="col-span-2 bg-white/5 p-6 rounded-2xl text-center border border-white/5 hover:border-purple-400/30 transition-all">
                                    <div className="text-4xl font-bold text-gradient mb-2">100%</div>
                                    <div className="text-sm text-gray-400">Compromiso</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
