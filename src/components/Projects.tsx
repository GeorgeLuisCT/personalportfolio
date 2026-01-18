"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaTimes, FaInfoCircle, FaLock } from "react-icons/fa";

const projects = [
    {
        title: "Sistema de Veterinaria",
        description: "Plataforma integral para la gestión de clínicas veterinarias. Incluye control de historias clínicas detalladas, gestión de inventario en tiempo real y sistema de facturación electrónica.",
        tags: ["Spring Boot", "Next.js", "PostgreSQL", "Tailwind"],
        images: ["/images/veterinary_proyect/reception.png", "/images/veterinary_proyect/sales.png"],
        github: "https://github.com/GeorgeLuisCT/veterinarySystem",
        demoLink: "https://coryvet.gaedet.com/login",
        modalType: "credentials",
        credentials: {
            user: "admin",
            pass: "adminpassword"
        }
    },
    {
        title: "Sistema de Hotel",
        description: "Aplicación web completa para administración hotelera. Gestiona reservas, check-in/out, control de huéspedes y ocupación.",
        tags: ["Java", "Tomcat", "MySQL", "React"],
        images: ["/images/hotel_Proyect/rooms.png", "/images/hotel_Proyect/calendar.png"],
        // When clicking github or link, it will just show the private modal
        github: "",
        modalType: "private"
    }
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ProjectCard = ({ project, setSelectedProject }: { project: any, setSelectedProject: any }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        if (!project.images || project.images.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
        }, 4000); // Change image every 4 seconds
        return () => clearInterval(interval);
    }, [project.images]);

    const activeImage = project.images ? project.images[currentImageIndex] : project.image;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-2xl overflow-hidden bg-card border border-card-border hover:border-primary/50 transition-all shadow-2xl hover:shadow-[0_0_30px_rgba(122,247,154,0.1)]"
        >
            <div className="relative h-64 w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={activeImage}
                            alt={project.title}
                            fill
                            className="object-cover transform group-hover:scale-105 transition-transform duration-[2000ms]"
                        />
                    </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-10">
                    {project.github ? (
                        <a href={project.github} target="_blank" className="p-3 bg-white text-black rounded-full hover:bg-primary transition-colors" title="Ver Código">
                            <FaGithub size={20} />
                        </a>
                    ) : (
                        <button onClick={() => setSelectedProject({ ...project, view: 'github' })} className="p-3 bg-white text-black rounded-full hover:bg-primary transition-colors" title="Ver Código">
                            <FaGithub size={20} />
                        </button>
                    )}

                    <button
                        onClick={() => setSelectedProject(project)}
                        className="p-3 bg-white text-black rounded-full hover:bg-secondary transition-colors"
                        title="Ver Detalles"
                    >
                        <FaExternalLinkAlt size={20} />
                    </button>
                </div>
            </div>

            <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag: string) => (
                        <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-gray-300 group-hover:border-primary/30 transition-colors">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export const Projects = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [selectedProject, setSelectedProject] = useState<any>(null);

    return (
        <section id="projects" className="py-20 relative bg-white/[0.02]">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-5xl font-bold mb-16 text-center"
                >
                    Proyectos <span className="text-gradient">Destacados</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} setSelectedProject={setSelectedProject} />
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 px-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl max-w-lg w-full shadow-2xl z-10"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                            >
                                <FaTimes size={24} />
                            </button>

                            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                                {selectedProject.modalType === 'credentials' ? <FaInfoCircle className="text-secondary" /> : <FaLock className="text-primary" />}
                                {selectedProject.title}
                            </h3>

                            {selectedProject.modalType === 'credentials' && (
                                <div className="space-y-6">
                                    <p className="text-gray-300">
                                        Para acceder a la demostración, utiliza las siguientes credenciales de prueba:
                                    </p>
                                    <div className="bg-white/5 p-4 rounded-lg border border-white/5 font-mono text-sm space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500">Usuario:</span>
                                            <span className="text-primary font-bold bg-primary/10 px-2 py-1 rounded select-all">{selectedProject.credentials.user}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500">Contraseña:</span>
                                            <span className="text-primary font-bold bg-primary/10 px-2 py-1 rounded select-all">{selectedProject.credentials.pass}</span>
                                        </div>
                                    </div>
                                    <a
                                        href={selectedProject.demoLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block w-full py-3 bg-primary text-black font-bold text-center rounded-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(122,247,154,0.2)]"
                                    >
                                        Ir a la Demo
                                    </a>
                                </div>
                            )}

                            {selectedProject.modalType === 'private' && (
                                <div className="space-y-6">
                                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-200 text-sm">
                                        <p>Este es un proyecto privado desarrollado bajo acuerdo de confidencialidad.</p>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed">
                                        No puedo compartir el código fuente ni una demo pública directa.
                                        Sin embargo, estaré encantado de explicarte los detalles técnicos, la arquitectura y los desafíos resueltos en una entrevista.
                                    </p>
                                    <a
                                        href="#contact"
                                        onClick={() => setSelectedProject(null)}
                                        className="block w-full py-3 bg-white/10 text-white font-bold text-center rounded-lg hover:bg-white/20 transition-all border border-white/10"
                                    >
                                        Contáctame para más info
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    )
}
