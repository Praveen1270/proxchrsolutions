import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import FAQ from "@/components/FAQ";
import Link from "next/link";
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
  ArrowRight,
  CheckCircle,
  Clock,
  ShieldCheck,
  TrendingUp,
  Star,
} from "lucide-react";

const services = [
  {
    icon: <Building2 size={24} />,
    title: "Company Registration",
    description: "Pvt. Ltd, LLP, Partnership, Proprietorship registration",
    href: "/services#companies-registration",
  },
  {
    icon: <FileText size={24} />,
    title: "ITR Filing",
    description: "Income Tax Return filing for individuals and businesses",
    href: "/services#itr-filing",
  },
  {
    icon: <Receipt size={24} />,
    title: "GST Registration & Filing",
    description: "Complete GST registration and monthly/quarterly filing",
    href: "/services#gst-registration",
  },
  {
    icon: <Shield size={24} />,
    title: "ESI PF PT Filing",
    description: "Employee social security compliance made easy",
    href: "/services#esi-pf-pt",
  },
  {
    icon: <ScrollText size={24} />,
    title: "Trade License",
    description: "Municipal trade license for your business operations",
    href: "/services#trade-license",
  },
  {
    icon: <UtensilsCrossed size={24} />,
    title: "Food License",
    description: "FSSAI food safety license for food businesses",
    href: "/services#food-license",
  },
  {
    icon: <Factory size={24} />,
    title: "MSME License",
    description: "Micro, Small & Medium Enterprise registration benefits",
    href: "/services#msme-license",
  },
  {
    icon: <Fingerprint size={24} />,
    title: "Digital Signature (DSC)",
    description: "Class 2 & 3 digital signature certificates",
    href: "/services#dsc",
  },
  {
    icon: <Store size={24} />,
    title: "Shop & Establishment",
    description: "Mandatory license for all commercial establishments",
    href: "/services#shop-establishment",
  },
  {
    icon: <ClipboardCheck size={24} />,
    title: "Vendor & Client Audits",
    description: "Comprehensive audit services for businesses",
    href: "/services#vendor-audit",
  },
  {
    icon: <FileCheck size={24} />,
    title: "PSARA License",
    description: "Private Security Agencies Regulation Act license",
    href: "/services#psara-license",
  },
  {
    icon: <Users size={24} />,
    title: "Payroll Outsourcing",
    description: "Complete payroll management and compliance",
    href: "/services#payroll",
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    rating: 5,
    quote: "PROXC HR made our company registration effortless. They handled everything from documentation to follow-ups. Highly recommended for startups in Hyderabad.",
  },
  {
    name: "Priya Sharma",
    rating: 5,
    quote: "We've been using their payroll services for 6 months now. Professional, accurate, and always on time. Great team to work with.",
  },
  {
    name: "Suresh Reddy",
    rating: 4,
    quote: "Got our GST registration done in just 4 days. The team explained every step clearly. Transparent pricing with no hidden charges.",
  },
  {
    name: "Anita Deshmukh",
    rating: 5,
    quote: "Excellent compliance support. They handle our ESI, PF, and PT filings every month without fail. Very professional team.",
  },
];

const metadata = {
  title: "PROXC HR Solutions LLP | Business & Compliance Services Hyderabad",
  description: "One stop solution for GST filing, company registration, trade license, payroll, DSC, MSME, ITR and more in Hyderabad, Telangana.",
};

export { metadata };

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-muted uppercase tracking-widest mb-6">
            Trusted By
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
            {["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5", "Brand 6"].map((b) => (
              <div key={b} className="h-8 w-24 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-400 font-semibold">
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">What We Offer</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-[#1B3A7A] mb-4 mt-2">
              Explore Our Services
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Comprehensive compliance and business services under one roof — from registration to ongoing management
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#00BFFF] text-[#1B3A7A] px-8 py-3 rounded-full font-bold text-sm hover:bg-[#33CCFF] transition-colors"
            >
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#0D1B3E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Our Impact</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-white mt-2 mb-4">
              PROXC by the Numbers
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Clients Served", icon: <Users size={28} /> },
              { number: "4.7★", label: "Google Rating", icon: <Star size={28} /> },
              { number: "12", label: "Services Offered", icon: <Building2 size={28} /> },
              { number: "10+", label: "Years Experience", icon: <Clock size={28} /> },
            ].map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="w-14 h-14 rounded-full bg-[#00BFFF]/10 flex items-center justify-center mx-auto mb-3 text-[#00BFFF] group-hover:bg-[#00BFFF]/20 transition-colors">
                  {stat.icon}
                </div>
                <p className="font-heading text-3xl lg:text-4xl font-extrabold text-[#00BFFF] mb-1">
                  {stat.number}
                </p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bubble-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Why Choose Us</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-[#1B3A7A] mt-2 mb-4">
              Why PROXC HR Solutions?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck size={36} />,
                title: "100% Accuracy",
                desc: "Every document and filing is meticulously reviewed by our expert team to ensure zero errors and complete compliance.",
              },
              {
                icon: <Clock size={36} />,
                title: "2x Faster Service",
                desc: "Most registrations completed in 3–7 business days. Our streamlined process saves you time at every step.",
              },
              {
                icon: <TrendingUp size={36} />,
                title: "Upto 7% Tax Savings",
                desc: "We identify every eligible deduction and input tax credit to maximize your savings and improve cash flow.",
              },
              {
                icon: <CheckCircle size={36} />,
                title: "Zero Compliance Risk",
                desc: "Stay compliant with latest regulations. Our experts keep you updated with every regulatory change.",
              },
              {
                icon: <Shield size={36} />,
                title: "Data Security First",
                desc: "Your business data is handled with the highest security standards. We never share your information with third parties.",
              },
              {
                icon: <Users size={36} />,
                title: "Dedicated Support",
                desc: "Get your own trusted expert. Track progress anytime and receive prompt responses to all your queries.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#00BFFF]/30 transition-all group">
                <div className="w-14 h-14 rounded-full bg-[#00BFFF]/10 flex items-center justify-center mb-4 text-[#00BFFF] group-hover:bg-[#1B3A7A]/10 group-hover:text-[#1B3A7A] transition-all">
                  {item.icon}
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1B3A7A] mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Testimonials</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-[#1B3A7A] mt-2 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted">
              Rated <span className="font-semibold text-[#00BFFF]">4.7★</span> on Google with 11+ reviews
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bubble-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Process</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-[#1B3A7A] mt-2 mb-4">
              How It Works
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Select Service", desc: "Choose the registration or compliance service you need." },
              { step: "02", title: "Submit Documents", desc: "Upload your documents online or share via WhatsApp." },
              { step: "03", title: "We Process", desc: "Our experts handle the entire process end-to-end." },
              { step: "04", title: "Get Delivered", desc: "Receive your certificate or filing acknowledgment." },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#00BFFF] text-[#1B3A7A] font-heading font-extrabold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1B3A7A] mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />

      <section className="bg-[#00BFFF] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl lg:text-3xl font-extrabold text-[#1B3A7A] mb-4">
            Ready to Start Your Business Journey?
          </h2>
          <p className="text-[#1B3A7A]/80 mb-8 max-w-xl mx-auto">
            Don&rsquo;t waste time with paperwork and confusing rules. Let our experts handle everything while you focus on growth.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="bg-[#1B3A7A] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-[#2A4A9E] transition-colors shadow-lg"
            >
              Book Service
            </Link>
            <Link
              href="/contact"
              className="border-2 border-[#1B3A7A] text-[#1B3A7A] px-8 py-3 rounded-full font-bold text-sm hover:bg-[#1B3A7A] hover:text-white transition-colors"
            >
              Contact Now
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "PROXC HR Solutions LLP",
            description: "One Stop Solution for Business & Compliance Services",
            telephone: "+919505083136",
            address: {
              "@type": "PostalAddress",
              streetAddress: "#1-10-134/17, Lane Number 1, Mayuri Marg, Begumpet",
              addressLocality: "Hyderabad",
              addressRegion: "Telangana",
              postalCode: "500016",
              addressCountry: "IN",
            },
            geo: { "@type": "GeoCoordinates", latitude: 17.4407465, longitude: 78.4584477 },
            openingHours: "Mo-Sa 09:00-19:00",
            url: "https://proxchr.com",
            aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", reviewCount: "11" },
          }),
        }}
      />
    </>
  );
}
