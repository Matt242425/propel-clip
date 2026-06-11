import { motion } from "framer-motion";

export default function Header() {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass-header"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between h-16 md:h-18">
        {/* Logo + Brand */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex-shrink-0">
            <img
              src="/logo.png"
              alt="Propel Clip Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-white font-outfit font-bold text-lg tracking-tight leading-none">
            <span className="text-white">PROPEL</span>
            <span className="text-[#007BFF]">clip</span>
          </span>
        </a>

        {/* CTA */}
        <motion.a
          href="#contact"
          onClick={scrollToContact}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white overflow-hidden group"
          style={{
            background: "linear-gradient(135deg, rgba(0,123,255,0.15) 0%, rgba(0,123,255,0.08) 100%)",
            border: "1px solid rgba(0,123,255,0.35)",
          }}
        >
          <span className="relative z-10">Nous contacter</span>
          <motion.span
            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: "linear-gradient(135deg, rgba(0,123,255,0.25), rgba(0,123,255,0.1))" }}
          />
        </motion.a>
      </div>
    </motion.header>
  );
}
