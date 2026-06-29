"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
  href?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  index = 0,
  href,
}: ServiceCardProps) {
  return (
    <motion.a
      href={href || "#"}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#00BFFF]/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer block"
    >
      <div className="w-12 h-12 rounded-full bg-[#1B3A7A]/10 flex items-center justify-center mb-4 group-hover:bg-[#00BFFF]/10 transition-colors">
        <div className="text-[#1B3A7A] group-hover:text-[#00BFFF] transition-colors">
          {icon}
        </div>
      </div>
      <h3 className="font-heading font-bold text-base text-[#1B3A7A] mb-2">
        {title}
      </h3>
      <p className="text-muted text-sm leading-relaxed">{description}</p>
    </motion.a>
  );
}
