"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Users, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#1B3A7A] via-[#0D1B3E] to-[#0D1B3E] overflow-hidden min-h-[85vh] flex items-center">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 25px 25px, white 1px, transparent 0)",
          backgroundSize: "50px 50px",
        }}
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-[#00BFFF]/20 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-32 right-16 w-14 h-14 border-2 border-[#00BFFF]/15 rounded-full animate-float hidden lg:block" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-[#00BFFF]/10 rounded-full animate-float hidden lg:block" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block text-[#00BFFF] font-semibold text-sm tracking-[0.2em] mb-4 uppercase">
              Your Business, Our Responsibility
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              BUSINESS &amp; COMPLIANCE SERVICES
            </h1>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              From company registration to GST filing, payroll to licenses &mdash; PROXC HR Solutions handles it all so you can focus on growing your business.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="bg-[#00BFFF] text-[#1B3A7A] px-6 py-3 rounded-full font-bold text-sm hover:bg-[#33CCFF] transition-colors shadow-lg shadow-[#00BFFF]/25"
              >
                EXPLORE SERVICES
              </Link>
              <Link
                href="/contact"
                className="border-2 border-[#00BFFF] text-[#00BFFF] px-6 py-3 rounded-full font-bold text-sm hover:bg-[#00BFFF] hover:text-[#1B3A7A] transition-colors"
              >
                CONTACT US
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex flex-col items-end gap-4"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 w-64 border border-white/10 animate-float" style={{ animationDelay: "0s" }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-[#00BFFF]/20 flex items-center justify-center">
                  <Building2 className="text-[#00BFFF]" size={20} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">12+</p>
                  <p className="text-gray-400 text-xs">Services</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 w-64 border border-white/10 animate-float" style={{ animationDelay: "0.5s" }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-[#00BFFF]/20 flex items-center justify-center">
                  <Users className="text-[#00BFFF]" size={20} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">500+</p>
                  <p className="text-gray-400 text-xs">Clients Served</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 w-64 border border-white/10 animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-[#00BFFF]/20 flex items-center justify-center">
                  <Star className="text-[#00BFFF]" size={20} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">4.7★</p>
                  <p className="text-gray-400 text-xs">Google Rating</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
