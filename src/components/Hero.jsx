import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 20 },
  },
};

export default function Hero() {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,123,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,123,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow blobs */}
      <div
        className="absolute top-1/4 left-0 w-[700px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 50%, rgba(0, 123, 255, 0.18) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 100% 100%, rgba(0, 123, 255, 0.08) 0%, transparent 60%)",
        }}
      />

      {/* Floating orb */}
      <motion.div
        animate={{
          y: [0, -24, 0],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-1/3 w-72 h-72 rounded-full pointer-events-none hidden lg:block"
        style={{
          background: "radial-gradient(circle, rgba(0,123,255,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Decorative diagonal line */}
      <div
        className="absolute top-0 right-[30%] w-px h-full opacity-10 hidden lg:block"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(0,123,255,0.6), transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-24 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Eyebrow tag */}
          <motion.div variants={itemVariants} className="mb-8">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{
                background: "rgba(0, 123, 255, 0.1)",
                border: "1px solid rgba(0, 123, 255, 0.25)",
                color: "#007BFF",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#007BFF] inline-block"
                style={{ animation: "pulse 2s infinite" }}
              />
              Agence de clipping vidéo premium
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-7"
          >
            <span className="text-gradient-hero">
              Vos vidéos ne sont pas des fichiers.
            </span>
            <br />
            <span className="text-gradient-hero">Ce sont des missiles.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-[#94A3B8] text-lg md:text-xl leading-relaxed mb-10 max-w-xl font-light"
          >
            Propel Clip transforme vos longs formats en une force de frappe
            virale.{" "}
            <span className="text-white font-medium">
              Précision chirurgicale.
            </span>{" "}
            <span className="text-white font-medium">Vitesse maximale.</span>
          </motion.p>

          {/* CTA Buttons row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 items-start"
          >
            {/* Primary CTA with pulse */}
            <motion.a
              href="#contact"
              onClick={scrollToContact}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 50px rgba(0, 123, 255, 0.65)",
              }}
              whileTap={{ scale: 0.97 }}
              className="relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-white text-base cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #007BFF 0%, #0056b3 100%)",
                boxShadow: "0 0 25px rgba(0, 123, 255, 0.4)",
                animation: "pulse-ring 2.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
              }}
            >
              <span>Lancer mon projet</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </motion.a>

            {/* Secondary ghost CTA */}
            <motion.a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-[#94A3B8] text-base cursor-pointer transition-colors duration-200 hover:text-white"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              Voir nos services
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap gap-8 md:gap-12"
          >
            {[
              { value: "3x", label: "plus de reach organique" },
              { value: "<48h", label: "délai de livraison" },
              { value: "100%", label: "satisfaction client" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-2xl md:text-3xl font-black text-white">
                  {stat.value}
                </span>
                <span className="text-xs text-[#94A3B8] font-medium tracking-wide uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #050A15, transparent)",
        }}
      />
    </section>
  );
}
