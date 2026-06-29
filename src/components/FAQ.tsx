"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is business registration and why is it important?",
    answer: "Business registration is the legal process of establishing your business as a recognised entity under Indian law. It's important because it gives your business legal identity, enables you to open bank accounts, file taxes, obtain licenses, and build trust with customers and investors.",
  },
  {
    question: "What documents are required for company registration?",
    answer: "The essential documents include: Identity Proof (PAN card of directors/shareholders), Address Proof (Aadhaar card, passport, or voter ID), Registered Office Proof (utility bill and NOC from property owner), and passport-sized photographs of directors/shareholders.",
  },
  {
    question: "What is the difference between Pvt Ltd and LLP?",
    answer: "Key differences: Pvt Ltd has shareholders while LLP has partners. Pvt Ltd has stricter compliance requirements but can raise equity capital. LLP cannot issue shares but has fewer compliance burdens. Both offer limited liability. The choice depends on your business goals, funding needs, and growth plans.",
  },
  {
    question: "How long does GST registration take?",
    answer: "GST registration typically takes 3–7 business days once all documents are submitted correctly. Our team handles the entire process from application to certificate delivery, including any follow-ups with the GST department.",
  },
  {
    question: "What is MSME/Udyam registration and who needs it?",
    answer: "Udyam Registration (formerly MSME registration) is a government registration for Micro, Small, and Medium Enterprises. It provides benefits like collateral-free loans, priority in government tenders, subsidies on patents and ISO certification, and electricity bill concessions. All small businesses should register.",
  },
  {
    question: "Do I need a trade license to operate in Hyderabad?",
    answer: "Yes, any business operating within Hyderabad municipal limits needs a trade license from GHMC. It's mandatory and operating without one can result in legal notices, fines, or business closure. We handle the complete application and liaison process.",
  },
  {
    question: "What is the difference between a food license and a trade license?",
    answer: "A trade license is a general municipal permit for any business to operate in a locality. A food license (FSSAI) is specifically for food businesses like restaurants, cafes, food manufacturers, and traders. Many businesses need both depending on their nature.",
  },
  {
    question: "How much does company registration cost?",
    answer: "The cost varies based on the type of entity: Proprietorship (₹2,499), Partnership (₹3,999), LLP (₹5,999), Private Limited (₹7,999). All our packages include document preparation, filing fees, and expert consultation. Contact us for a detailed quote.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">
            FAQ
          </span>
          <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-[#1B3A7A] mt-2 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted text-sm max-w-xl mx-auto">
            Everything you need to know about business registration, compliance,
            and our services.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-sm text-[#1B3A7A] pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-[#00BFFF] transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 text-muted text-sm leading-relaxed border-t border-gray-100 pt-3">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
