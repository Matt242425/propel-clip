import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Scissors, Zap, Rocket } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Le Cut",
    description:
      "Un montage ultra-dynamique calibré pour briser instantanément la passivité du scroll.",
    accent: "Montage",
    delay: 0,
    gradient: "from-blue-500/10 to-transparent",
  },
  {
    icon: Zap,
    title: "Le Hook",
    description:
      "Des accroches visuelles et textuelles magnétiques conçues pour captiver l'attention en moins de 2 secondes.",
    accent: "Accroche",
    delay: 0.1,
    gradient: "from-indigo-500/10 to-transparent",
  },
  {
    icon: Rocket,
    title: "La Propulsion",
    description:
      "Une stratégie de distribution multi-plateforme (TikTok, Reels, Shorts) optimisée pour dominer les algorithmes.",
    accent: "Distribution",
    delay: 0.2,
    gradient: "from-sky-500/10 to-transparent",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 20,
      delay,
    },
  }),
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="relative py-28 md:py-36 overflow-hidden">
      {/* Subtle top divider glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(0,123,255,0.5), transparent)",
        }}
      />

      {/* Section bg tint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(0,123,255,0.06) 0%, transparent 60%)",
        }}
      />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16"
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
            style={{
              background: "rgba(0, 123, 255, 0.1)",
              border: "1px solid rgba(0, 123, 255, 0.25)",
              color: "#007BFF",
            }}
          >
            Nos services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight max-w-2xl">
            Trois armes.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #fff 0%, #007BFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Un seul objectif.
            </span>
          </h2>
          <p className="mt-5 text-[#94A3B8] text-lg max-w-xl font-light leading-relaxed">
            Chaque format, chaque plateforme, chaque algorithme — nous avons
            conçu un arsenal complet pour maximiser votre impact.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                custom={service.delay}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 60px rgba(0,123,255,0.15)",
                  borderColor: "rgba(0,123,255,0.3)",
                  transition: { type: "spring", stiffness: 300, damping: 22 },
                }}
                className="relative group cursor-default rounded-2xl p-8 overflow-hidden transition-colors duration-300"
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  backdropFilter: "blur(12px)",
                }}
              >
                {/* Inner glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at top left, rgba(0,123,255,0.08) 0%, transparent 70%)",
                  }}
                />

                {/* Top-right accent line */}
                <div
                  className="absolute top-0 right-0 w-24 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to left, rgba(0,123,255,0.6), transparent)",
                  }}
                />
                <div
                  className="absolute top-0 right-0 w-px h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(0,123,255,0.6), transparent)",
                  }}
                />

                {/* Icon */}
                <div className="relative mb-7">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: "rgba(0, 123, 255, 0.12)",
                      border: "1px solid rgba(0, 123, 255, 0.2)",
                    }}
                  >
                    <Icon
                      size={22}
                      className="text-[#007BFF]"
                      strokeWidth={2}
                    />
                  </div>
                </div>

                {/* Accent badge */}
                <span
                  className="text-[10px] font-bold tracking-widest uppercase mb-3 inline-block"
                  style={{ color: "rgba(0,123,255,0.7)" }}
                >
                  {service.accent}
                </span>

                {/* Title */}
                <h3 className="text-2xl font-black text-white tracking-tight mb-4 leading-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#94A3B8] text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
