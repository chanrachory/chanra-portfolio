import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      className="text-center py-20 backdrop-blur-lg bg-white/10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-5xl font-bold">👋 Chanra</h1>
      <p className="text-gray-400 mt-4">Full-Stack Developer (Future)</p>
    </motion.section>
  );
}