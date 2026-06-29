"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Building2,
  FileText,
  Receipt,
  Shield,
  ScrollText,
  UtensilsCrossed,
  Factory,
  Fingerprint,
  Store,
  ClipboardCheck,
  FileCheck,
  Users,
} from "lucide-react";

const servicesData = [
  {
    id: "companies-registration",
    icon: <Building2 size={28} />,
    title: "Company Registration",
    description:
      "Starting a new business? We handle the complete registration process for all types of companies including Private Limited (Pvt. Ltd.), Limited Liability Partnership (LLP), Partnership firms, and Proprietorship concerns. Our team manages the entire paperwork, documentation, and follow-ups with the Registrar of Companies (ROC).",
    details: [
      "Who needs it: Entrepreneurs, startups, and businesses formalizing their structure",
      "Documents required: PAN card, Aadhaar, address proof, registered office proof",
      "Timeline: 5-10 business days for most registrations",
      "Includes: DIN, DPIN, incorporation certificate, PAN, TAN, bank account opening assistance",
    ],
  },
  {
    id: "itr-filing",
    icon: <FileText size={28} />,
    title: "ITR Filing",
    description:
      "We provide professional Income Tax Return filing services for individuals, businesses, and professionals. Our team ensures accurate computation of income, proper deduction claims, and timely filing to avoid penalties. We handle all ITR forms including ITR-1 through ITR-7.",
    details: [
      "Who needs it: All individuals and businesses with taxable income",
      "Documents required: Form 16, bank statements, investment proofs, rent receipts",
      "Timeline: 24-48 hours for simple returns, 3-5 days for business returns",
      "Includes: Income computation, deduction optimization, e-filing, acknowledgment download",
    ],
  },
  {
    id: "gst-registration",
    icon: <Receipt size={28} />,
    title: "GST Registration & Filing",
    description:
      "Complete Goods and Services Tax solutions including new GST registration for businesses and regular monthly/quarterly GST return filing. We handle GSTR-1, GSTR-3B, and annual returns with proper reconciliation. Our team stays updated with the latest GST rules and notifications.",
    details: [
      "Who needs it: Businesses with turnover over ₹20 lakh (₹10 lakh for NE states)",
      "Documents required: PAN, Aadhaar, bank account details, business address proof",
      "Timeline: Registration in 3-7 business days; returns by 20th of every month",
      "Includes: Registration, return filing, LUT filing, refund assistance, notice response",
    ],
  },
  {
    id: "esi-pf-pt",
    icon: <Shield size={28} />,
    title: "ESI PF PT Filing",
    description:
      "Comprehensive employee social security compliance services including Employee State Insurance (ESI), Provident Fund (PF), and Professional Tax (PT) registration and monthly filing. We help businesses stay compliant with labour laws and avoid penalties.",
    details: [
      "Who needs it: All establishments with 10+ employees (ESI) and 20+ employees (PF)",
      "Documents required: Company registration, employee list, salary details",
      "Timeline: Registration in 3-5 days; monthly filing by 15th",
      "Includes: Registration, monthly challan generation, return filing, employee addition/deletion",
    ],
  },
  {
    id: "trade-license",
    icon: <ScrollText size={28} />,
    title: "Trade License",
    description:
      "We assist in obtaining and renewing municipal trade licenses from the Greater Hyderabad Municipal Corporation (GHMC). A trade license is mandatory for any business operating within the city limits. Our team handles the application, documentation, and follow-up with municipal authorities.",
    details: [
      "Who needs it: All businesses operating in Hyderabad municipal areas",
      "Documents required: Property tax receipt, Aadhaar, business proof, NOC from neighbours",
      "Timeline: 7-15 business days",
      "Includes: Application filing, document preparation, liaison with GHMC, license delivery",
    ],
  },
  {
    id: "food-license",
    icon: <UtensilsCrossed size={28} />,
    title: "Food License",
    description:
      "FSSAI food safety license registration and renewal services for all food businesses including restaurants, food manufacturers, caterers, and food traders. We handle the complete process from application to inspection coordination.",
    details: [
      "Who needs it: All food business operators (FBOs) including restaurants, cafes, caterers",
      "Documents required: Business proof, kitchen layout, food safety management plan",
      "Timeline: 7-20 business days depending on license type (Basic/State/Central)",
      "Includes: FSSAI registration, document preparation, inspection coordination, license delivery",
    ],
  },
  {
    id: "msme-license",
    icon: <Factory size={28} />,
    title: "MSME License",
    description:
      "MSME (Micro, Small & Medium Enterprise) registration, also known as Udyog Aadhaar registration, provides numerous benefits for small businesses. We help you get registered quickly and avail government schemes, subsidies, and priority sector lending benefits.",
    details: [
      "Who needs it: Micro, small, and medium enterprises in manufacturing and services",
      "Documents required: Aadhaar, business details, investment in plant & machinery/equipment",
      "Timeline: 24-48 hours (online process)",
      "Includes: Udyam registration, certificate download, subsidy application guidance",
    ],
  },
  {
    id: "dsc",
    icon: <Fingerprint size={28} />,
    title: "Digital Signature (DSC)",
    description:
      "We provide Class 2 and Class 3 Digital Signature Certificates issued by certified authorities. DSC is essential for digital signing of documents, GST returns, income tax filings, company incorporation documents, and e-tenders.",
    details: [
      "Who needs it: Business owners, directors, professionals filing returns online",
      "Documents required: Aadhaar, PAN card, passport-size photo",
      "Timeline: 24-48 hours for Class 2; 2-3 days for Class 3",
      "Includes: Token delivery, installation support, renewal reminders",
    ],
  },
  {
    id: "shop-establishment",
    icon: <Store size={28} />,
    title: "Shop & Establishment",
    description:
      "Mandatory registration under the Telangana Shops and Establishments Act for all commercial establishments operating in the state. This license regulates working hours, holidays, wages, and employment conditions.",
    details: [
      "Who needs it: All shops, offices, and commercial establishments in Telangana",
      "Documents required: Business address proof, owner Aadhaar, trade license (if any)",
      "Timeline: 5-10 business days",
      "Includes: Application filing, document verification, license issuance, renewal support",
    ],
  },
  {
    id: "vendor-audit",
    icon: <ClipboardCheck size={28} />,
    title: "Vendor & Client Audits",
    description:
      "Professional audit services for vendor assessments and client compliance audits. We conduct thorough audits of your vendors, suppliers, and internal processes to ensure compliance with contractual obligations, quality standards, and regulatory requirements.",
    details: [
      "Who needs it: Companies needing vendor due diligence or compliance audits",
      "Scope includes: Financial audit, compliance audit, operational audit, quality audit",
      "Timeline: 3-10 business days depending on scope",
      "Includes: Audit planning, on-site/hybrid audit, detailed report with recommendations",
    ],
  },
  {
    id: "psara-license",
    icon: <FileCheck size={28} />,
    title: "PSARA License",
    description:
      "Private Security Agencies Regulation Act (PSARA) license is mandatory for any agency providing security services. We assist in obtaining and renewing PSARA licenses from the Telangana State Government, handling the complete application process.",
    details: [
      "Who needs it: Security agencies and personnel providing private security services",
      "Documents required: Company registration, police verification, training certificates",
      "Timeline: 30-60 days (subject to police verification)",
      "Includes: Application preparation, police verification coordination, license tracking",
    ],
  },
  {
    id: "payroll",
    icon: <Users size={28} />,
    title: "Payroll Outsourcing",
    description:
      "Complete payroll outsourcing solutions for businesses of all sizes. We manage your entire employee payroll cycle including salary processing, tax deductions, PF/ESI contributions, payslip generation, and compliance reporting.",
    details: [
      "Who needs it: Startups and SMEs wanting to focus on core business",
      "Services include: Salary processing, TDS, PF, ESI, PT, bonus, gratuity",
      "Setup timeline: 2-3 days for implementation",
      "Includes: Monthly payroll processing, compliance, employee portal, MIS reports",
    ],
  },
];

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(servicesData[0].id);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const match = servicesData.find((s) => s.id === hash);
      if (match) setActiveService(match.id);
    }
  }, []);

  const current = servicesData.find((s) => s.id === activeService) || servicesData[0];

  return (
    <>
      <section className="bg-gradient-to-br from-[#1B3A7A] via-[#0D1B3E] to-[#0D1B3E] py-20 lg:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle at 25px 25px, white 1px, transparent 0)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Our Expertise</span>
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-4 mt-2">
            Our Services
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Comprehensive business and compliance services tailored for Hyderabad&rsquo;s businesses
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex gap-8">
            <aside className="lg:w-72 shrink-0 mb-8 lg:mb-0">
              <div className="lg:sticky lg:top-24">
                <h3 className="font-heading font-bold text-[#1B3A7A] mb-4 text-sm uppercase tracking-wider">
                  All Services
                </h3>
                <nav className="flex flex-col gap-1">
                  {servicesData.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setActiveService(s.id);
                        window.location.hash = s.id;
                      }}
                      className={`text-left text-sm px-4 py-2.5 rounded-lg transition-all ${
                        activeService === s.id
                          ? "bg-[#00BFFF] text-[#1B3A7A] font-bold"
                          : "bg-white text-gray-700 border-l-3 border-transparent hover:border-l-[#00BFFF] hover:bg-gray-50"
                      }`}
                      style={activeService !== s.id ? { borderLeftWidth: "3px", borderLeftColor: "transparent" } : {}}
                      onMouseEnter={(e) => {
                        if (activeService !== s.id) {
                          (e.currentTarget as HTMLElement).style.borderLeftColor = "#00BFFF";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (activeService !== s.id) {
                          (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                        }
                      }}
                    >
                      {s.title}
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="flex-1 min-h-[400px]">
              <div className="max-w-3xl">
                <div className="w-14 h-14 rounded-full bg-[#00BFFF]/10 flex items-center justify-center text-[#00BFFF] mb-4">
                  {current.icon}
                </div>
                <h2 className="font-heading text-2xl lg:text-3xl font-extrabold text-[#1B3A7A] mb-4">
                  {current.title}
                </h2>
                <p className="text-muted leading-relaxed mb-6">
                  {current.description}
                </p>
                <div className="mb-6">
                  <h4 className="font-heading font-bold text-[#1B3A7A] mb-3 text-sm uppercase tracking-wider">
                    What&rsquo;s Included
                  </h4>
                  <ul className="space-y-2">
                    {current.details.map((d, j) => (
                      <li key={j} className="text-sm text-muted flex items-start gap-2">
                        <span className="text-[#00BFFF] mt-0.5 shrink-0">▸</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="inline-block bg-[#00BFFF] text-[#1B3A7A] px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#33CCFF] transition-colors"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#00BFFF] py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-xl text-[#1B3A7A]">Need help choosing the right service?</h3>
            <p className="text-[#1B3A7A]/70 text-sm">Our experts will guide you through the best options for your business.</p>
          </div>
          <Link
            href="/contact"
            className="border-2 border-[#1B3A7A] text-[#1B3A7A] px-8 py-2.5 rounded-full font-bold text-sm hover:bg-[#1B3A7A] hover:text-white transition-colors shrink-0"
          >
            CONTACT US
          </Link>
        </div>
      </section>
    </>
  );
}
