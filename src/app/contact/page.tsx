import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail } from "lucide-react";

const GOOGLE_MAPS_URL = "https://maps.google.com/?q=1-10-134/17,+Lane+Number+1,+Mayuri+Marg,+Begumpet,+Hyderabad,+Telangana+500016";

export const metadata = {
  title: "Contact Us | PROXC HR Solutions LLP",
  description: "Get in touch with PROXC HR Solutions in Begumpet, Hyderabad. Call 95050 83136 or visit us for business registration, GST, ITR, and compliance services.",
};

export default function ContactPage() {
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
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em]">
            FEEL FREE TO SEND US A MESSAGE NOW!
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bubble-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <a
              href="tel:+919505083136"
              className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 block hover:shadow-md hover:border-[#00BFFF]/30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#00BFFF]/10 flex items-center justify-center mx-auto mb-3 text-[#00BFFF]">
                <Phone size={24} />
              </div>
              <h3 className="font-heading font-bold text-base text-[#1B3A7A] mb-1">Phone</h3>
              <p className="text-muted text-sm">
                95050 83136<br />77806 44420
              </p>
            </a>
            <a
              href="mailto:info@proxchr.com"
              className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 block hover:shadow-md hover:border-[#00BFFF]/30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#00BFFF]/10 flex items-center justify-center mx-auto mb-3 text-[#00BFFF]">
                <Mail size={24} />
              </div>
              <h3 className="font-heading font-bold text-base text-[#1B3A7A] mb-1">Email</h3>
              <p className="text-muted text-sm">info@proxchr.com</p>
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 block hover:shadow-md hover:border-[#00BFFF]/30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#00BFFF]/10 flex items-center justify-center mx-auto mb-3 text-[#00BFFF]">
                <MapPin size={24} />
              </div>
              <h3 className="font-heading font-bold text-base text-[#1B3A7A] mb-1">Location</h3>
              <p className="text-muted text-sm">
                #1-10-134/17, Lane Number 1, Mayuri Marg, Begumpet, Hyderabad - 500016
              </p>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#00BFFF] font-semibold text-sm tracking-[0.2em] uppercase">Get In Touch</span>
            <h2 className="font-heading text-3xl font-extrabold text-[#1B3A7A] mt-2 mb-4">Send Us a Message</h2>
            <p className="text-muted text-sm">Have a question or need assistance? Fill out the form below and we&rsquo;ll get back to you within 24 hours.</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="py-8 lg:py-12 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative group"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.207382112332!2d78.4584477!3d17.4407465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90c1c1c1c1c1%3A0x1c1c1c1c1c1c1c1c!2sBegumpet%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: "8px", pointerEvents: "none" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PROXC HR Solutions Location"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-lg">
              <span className="bg-white text-[#1B3A7A] px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                Open in Google Maps
              </span>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
