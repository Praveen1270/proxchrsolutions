"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  quote: string;
  rating: number;
  index?: number;
}

export default function TestimonialCard({
  name,
  quote,
  rating,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
    >
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}
          />
        ))}
      </div>
      <p className="text-muted text-sm leading-relaxed mb-4 italic">
        &ldquo;{quote}&rdquo;
      </p>
      <p className="font-semibold text-sm text-[#1B3A7A]">{name}</p>
    </motion.div>
  );
}
