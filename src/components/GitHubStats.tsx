"use client";
import { motion } from "framer-motion";

export const GitHubStats = () => {
    return (
        <section className="py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold mb-8">Estadísticas de <span className="text-white">GitHub</span></h2>
                </motion.div>

                <div className="flex flex-col items-center gap-8">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        className="w-full max-w-4xl flex justify-center"
                    >
                        {/* Summary Cards */}
                        <img
                            src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=GeorgeLuisCT&theme=github_dark"
                            alt="GitHub Stats"
                            className="w-full h-auto rounded-xl shadow-lg"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#161b22] p-2 shadow-lg"
                    >
                        <img
                            src="https://raw.githubusercontent.com/GeorgeLuisCT/GeorgeLuisCT/output/github-contribution-grid-snake-dark.svg"
                            alt="Snake animation"
                            className="w-full"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
