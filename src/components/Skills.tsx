"use client";
import { motion } from "framer-motion";
import { FaJava, FaReact, FaPython, FaJs, FaNodeJs, FaUnity, FaGitAlt } from "react-icons/fa";
import { SiSpring, SiNextdotjs, SiPostgresql, SiTailwindcss, SiSupabase, SiMysql, SiSharp } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const skills = [
    { name: "Java", icon: FaJava, color: "#f89820", core: true },
    { name: "Spring Boot", icon: SiSpring, color: "#6db33f", core: true },
    { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", core: true },
    { name: "React", icon: FaReact, color: "#61DAFB", core: true },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#336791", core: true },
    { name: "Tailwind", icon: SiTailwindcss, color: "#38bdf8", core: true },
    { name: "Supabase", icon: SiSupabase, color: "#3ecf8e", core: true },
    { name: "C#", icon: SiSharp, color: "#239120", core: false },
    { name: "Python", icon: FaPython, color: "#3776ab", core: false },
    { name: "JavaScript", icon: FaJs, color: "#f7df1e", core: false },
    { name: "Node.js", icon: FaNodeJs, color: "#339933", core: false },
    { name: "MySQL", icon: SiMysql, color: "#4479a1", core: false },
    { name: "Unity", icon: FaUnity, color: "#ffffff", core: false },
    { name: "Git", icon: FaGitAlt, color: "#f05032", core: false },
    { name: "VS Code", icon: VscVscode, color: "#007acc", core: false },
];

export const Skills = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Tecnologías y <span className="text-gradient">Herramientas</span></h2>
                    <p className="text-gray-400">Mi arsenal técnico</p>
                </motion.div>

                <div className="mb-12">
                    <h3 className="text-2xl font-semibold mb-8 text-center text-primary/80">🌟 Especialidad (Stack Principal)</h3>
                    <div className="flex flex-wrap justify-center gap-6">
                        {skills.filter(s => s.core).map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center gap-3 min-w-[120px] hover:bg-white/10 hover:border-primary/50 cursor-pointer transition-colors group"
                            >
                                <skill.icon className="text-5xl group-hover:scale-110 transition-transform" style={{ color: skill.color }} />
                                <span className="font-medium text-sm">{skill.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-2xl font-semibold mb-8 text-center text-gray-400">📚 Otros conocimientos</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {skills.filter(s => !s.core).map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -5 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-colors"
                            >
                                <skill.icon className="text-2xl" style={{ color: skill.color }} />
                                <span className="font-medium text-sm text-gray-300">{skill.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
