"use client";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export const Footer = () => {
    return (
        <footer id="contact" className="py-12 border-t border-white/10 bg-black/50 backdrop-blur-sm relative z-10">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-2xl font-bold mb-8">Conectemos</h2>

                <div className="flex justify-center gap-6 mb-12">
                    <a href="https://www.linkedin.com/in/jorge-castrejon-tarrillo-680048333" target="_blank" aria-label="LinkedIn" className="p-4 bg-white/5 rounded-full hover:bg-[#0077B5] hover:text-white transition-all transform hover:scale-110">
                        <FaLinkedin size={24} />
                    </a>
                    <a href="https://github.com/GeorgeLuisCT" target="_blank" aria-label="GitHub" className="p-4 bg-white/5 rounded-full hover:bg-white hover:text-black transition-all transform hover:scale-110">
                        <FaGithub size={24} />
                    </a>
                    <a href="mailto:georgeluisct19@gmail.com" aria-label="Email" className="p-4 bg-white/5 rounded-full hover:bg-[#D14836] hover:text-white transition-all transform hover:scale-110">
                        <FaEnvelope size={24} />
                    </a>
                </div>

                <div className="max-w-xl mx-auto mb-12 p-6 border border-white/5 rounded-xl bg-white/[0.02]">
                    <p className="italic text-gray-400 text-lg">"Talk is cheap. Show me the code."</p>
                    <p className="mt-2 font-bold text-primary">— Linus Torvalds</p>
                </div>

                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} Jorge Castrejon. Creado con Next.js y Tailwind.
                </p>
            </div>
        </footer>
    )
}
