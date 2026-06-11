import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-10 overflow-hidden">
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Propel Clip" className="w-6 h-6 object-contain opacity-70" />
            <span className="text-[#94A3B8] text-sm font-medium">
              <span className="text-white/60">PROPEL</span>
              <span style={{ color: "rgba(0,123,255,0.7)" }}>clip</span>
            </span>
          </div>

          {/* Copyright */}
          <p className="text-[#94A3B8] text-sm font-light text-center">
            © 2026 Propel Clip. Tous droits réservés.
          </p>

          {/* Right decoration */}
          <div className="flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#007BFF] inline-block opacity-60"
              style={{ animation: "pulse 3s infinite" }}
            />
            <span className="text-xs text-[#94A3B8]/50 font-light tracking-wide">
              Firing missiles daily
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
