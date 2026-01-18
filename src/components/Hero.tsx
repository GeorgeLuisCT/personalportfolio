"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaCode } from "react-icons/fa";

export const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-4 pt-20">
            {/* Background glow */}
            {/* Background glow */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            {/* Removed bottom right glow to prevent visual artifacts */}

            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-left"
                >
                    <div className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary mb-6 font-medium text-sm">
                        👋 Hola, soy Jorge
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        Jorge <span className="text-gradient">Castrejon</span>
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-gray-400 mb-6 font-light">
                        Full Stack Developer
                    </h2>
                    <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
                        Especializado en crear soluciones escalables con Spring Boot, Next.js y PostgreSQL.
                        Enfocado en código limpio y experiencias de usuario premium.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a href="/CV_Jorge_Castrejon_FullStack_Developer.pdf" download="CV_Jorge_Castrejon_FullStack_Developer.pdf" className="px-8 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(122,247,154,0.3)] flex items-center justify-center gap-2">
                            <span>Descargar CV</span>
                        </a>
                        <a href="#contact" className="px-8 py-3 border border-white/20 rounded-lg hover:bg-white/5 transition-all text-center">
                            Contáctame
                        </a>
                    </div>

                    <div className="flex gap-6 mt-12 text-2xl text-gray-400">
                        <a href="https://github.com/GeorgeLuisCT" target="_blank" className="hover:text-white transition-colors"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/jorge-castrejon-tarrillo-680048333" target="_blank" className="hover:text-[#0077B5] transition-colors"><FaLinkedin /></a>
                        <a href="mailto:georgeluisct19@gmail.com" className="hover:text-[#D14836] transition-colors"><FaEnvelope /></a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
                        <Image
                            src="/images/photo_profile.png"
                            alt="Jorge Castrejon"
                            fill
                            className="object-cover rounded-full relative z-10 drop-shadow-2xl border-4 border-white/10"
                            priority
                        />
                    </div>
                    {/* Floating cards */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="absolute top-[10%] right-[10%] glass p-4 rounded-xl flex items-center gap-3 z-20"
                    >
                        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><FaCode /></div>
                        <div>
                            <div className="text-xs text-gray-400">Stack</div>
                            <div className="font-bold">Full Stack</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
