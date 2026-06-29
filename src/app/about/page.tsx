import Link from "next/link";
import { Shield, Target, TrendingUp, HeartHandshake, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us | PROXC HR Solutions LLP",
  description: "Learn about PROXC HR Solutions — Hyderabad's trusted business and compliance services partner. Expert consultants, 10+ years experience, 500+ clients served.",
};

export default function AboutPage() {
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
          <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">About Us</span>
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-4 mt-2">
            Who <span className="text-[#00BFFF]">We Are</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Your trusted partner for business and compliance services in Hyderabad, Telangana.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Our Story</span>
              <h2 className="font-heading text-3xl font-extrabold text-[#1B3A7A] mb-6 mt-2">
                Your Business, <span className="text-[#00BFFF]">Our Responsibility</span>
              </h2>
              <p className="text-muted leading-relaxed mb-4">
                PROXC HR Solutions is a Hyderabad-based business and compliance services firm dedicated to helping entrepreneurs and businesses navigate the complex regulatory landscape of India.
              </p>
              <p className="text-muted leading-relaxed mb-6">
                Founded in Hyderabad, we have been serving businesses across Telangana with reliable compliance and business services. Our mission is to simplify the regulatory burden on SMEs and startups so they can focus on what they do best — growing their business.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#00BFFF] text-[#1B3A7A] px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#33CCFF] transition-colors"
              >
                Talk to Our Experts <ArrowRight size={16} />
              </Link>
            </div>
            <div className="hidden lg:flex justify-center">
              <svg viewBox="0 0 400 320" className="w-full max-w-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="50" y="80" width="300" height="200" rx="12" fill="#1B3A7A" fillOpacity="0.08" stroke="#1B3A7A" strokeWidth="2" strokeOpacity="0.2" />
                <rect x="80" y="110" width="100" height="60" rx="6" fill="#00BFFF" fillOpacity="0.2" stroke="#00BFFF" strokeOpacity="0.5" />
                <rect x="200" y="110" width="120" height="60" rx="6" fill="#00BFFF" fillOpacity="0.2" stroke="#00BFFF" strokeOpacity="0.5" />
                <rect x="80" y="190" width="240" height="50" rx="6" fill="#00BFFF" fillOpacity="0.15" stroke="#00BFFF" strokeOpacity="0.4" />
                <circle cx="80" cy="60" r="30" fill="#00BFFF" fillOpacity="0.3" stroke="#00BFFF" strokeWidth="2" />
                <circle cx="200" cy="40" r="20" fill="#00BFFF" fillOpacity="0.2" stroke="#00BFFF" strokeWidth="1.5" />
                <circle cx="330" cy="70" r="25" fill="#00BFFF" fillOpacity="0.2" stroke="#00BFFF" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bubble-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Our Team</span>
            <h2 className="font-heading text-3xl font-extrabold text-[#1B3A7A] mt-2 mb-4">Meet the Team</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Venkatesh Rao", role: "Founder & Lead Consultant", initials: "VR", desc: "10+ years of experience in business compliance and registrations." },
              { name: "Anita Sharma", role: "Senior Compliance Officer", initials: "AS", desc: "Expert in labour law compliance and regulatory filings." },
              { name: "Rajesh Kumar", role: "Accounts & Taxation Head", initials: "RK", desc: "Specializes in GST, ITR, and financial auditing." },
            ].map((person) => (
              <div key={person.name} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                <div className="w-20 h-20 rounded-full bg-[#1B3A7A]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-2xl text-[#1B3A7A]">{person.initials}</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1B3A7A]">{person.name}</h3>
                <p className="text-[#00BFFF] font-semibold text-sm mb-2">{person.role}</p>
                <p className="text-muted text-xs">{person.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Our Values</span>
            <h2 className="font-heading text-3xl font-extrabold text-[#1B3A7A] mt-2 mb-4">What Drives Us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield size={32} />, title: "Integrity", desc: "We uphold the highest standards of honesty and transparency in every engagement." },
              { icon: <Target size={32} />, title: "Accuracy", desc: "Every document, filing, and report is meticulously checked for precision." },
              { icon: <TrendingUp size={32} />, title: "Speed", desc: "We respect your time and deliver results within committed timelines." },
              { icon: <HeartHandshake size={32} />, title: "Client-First", desc: "Your business goals drive our approach and solutions." },
            ].map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#00BFFF]/10 flex items-center justify-center mx-auto mb-4 text-[#00BFFF]">
                  {value.icon}
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1B3A7A] mb-2">{value.title}</h3>
                <p className="text-muted text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#00BFFF] py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-xl text-[#1B3A7A]">Talk to Our Experts</h3>
            <p className="text-[#1B3A7A]/70 text-sm">Let our team guide you through the right compliance solutions for your business.</p>
          </div>
          <Link
            href="/contact"
            className="border-2 border-[#1B3A7A] text-[#1B3A7A] px-8 py-2.5 rounded-full font-bold text-sm hover:bg-[#1B3A7A] hover:text-white transition-colors shrink-0"
          >
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </>
  );
}
