import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Copy, Check, Mail, ArrowUpRight } from "lucide-react";

const EMAIL = "grevilliotmatthieu@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const el = document.createElement("textarea");
      el.value = EMAIL;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
      {/* Divider top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(0,123,255,0.3), transparent)",
        }}
      />

      {/* Large ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,123,255,0.09) 0%, transparent 65%)",
          filter: "blur(30px)",
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="max-w-3xl mx-auto text-center">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{
                background: "rgba(0, 123, 255, 0.1)",
                border: "1px solid rgba(0, 123, 255, 0.25)",
                color: "#007BFF",
              }}
            >
              Contact
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mb-6"
          >
            Prêt à passer au{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #007BFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              niveau supérieur ?
            </span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#94A3B8] text-lg leading-relaxed mb-14 font-light"
          >
            Pas de formulaires interminables.{" "}
            <span className="text-white font-medium">
              Écrivez-nous directement.
            </span>
          </motion.p>

          {/* Email display card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl p-8 md:p-10 mb-8"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Top accent */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px pointer-events-none"
              style={{
                background: "linear-gradient(to right, transparent, rgba(0,123,255,0.6), transparent)",
              }}
            />

            {/* Email address */}
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-block text-xl md:text-2xl lg:text-3xl font-bold text-white tracking-tight transition-all duration-300 mb-8 hover:text-[#007BFF]"
              style={{ wordBreak: "break-all" }}
            >
              {EMAIL}
            </a>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Copy button */}
              <motion.button
                onClick={handleCopy}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 overflow-hidden"
                style={{
                  background: copied
                    ? "rgba(34, 197, 94, 0.15)"
                    : "rgba(255,255,255,0.05)",
                  border: copied
                    ? "1px solid rgba(34, 197, 94, 0.35)"
                    : "1px solid rgba(255,255,255,0.12)",
                  color: copied ? "rgb(134, 239, 172)" : "#94A3B8",
                }}
              >
                <motion.span
                  key={copied ? "check" : "copy"}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="flex items-center gap-2.5"
                >
                  {copied ? (
                    <>
                      <Check size={16} strokeWidth={2.5} />
                      <span>Copié !</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={2} />
                      <span>Copier l'adresse</span>
                    </>
                  )}
                </motion.span>
              </motion.button>

              {/* Mailto button */}
              <motion.a
                href={`mailto:${EMAIL}`}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 35px rgba(0, 123, 255, 0.5)",
                }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-white"
                style={{
                  background: "linear-gradient(135deg, #007BFF 0%, #0056b3 100%)",
                  boxShadow: "0 0 20px rgba(0, 123, 255, 0.3)",
                }}
              >
                <Mail size={16} strokeWidth={2} />
                <span>Nous écrire</span>
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </motion.a>
            </div>
          </motion.div>

          {/* Reassurance line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-[#94A3B8] text-sm font-light"
          >
            Réponse garantie sous{" "}
            <span className="text-white font-medium">24 heures ouvrées.</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
