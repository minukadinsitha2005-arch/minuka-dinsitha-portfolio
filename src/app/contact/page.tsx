import { createPageMetadata } from "@/lib/seo";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ContactCard } from "@/components/contact/contact-card";
import { ContactForm } from "@/components/contact/contact-form";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { ContentContainer } from "@/components/ui/content-container";
import { contact } from "@/content/contact";
import "./contact.css";

export const metadata = createPageMetadata("Contact", "Connect with Minuka Dinsitha about technology, cybersecurity, AI development, professional opportunities, or English Medium Mathematics classes.", "/contact");

export default function ContactPage() {
  const mathematicsHref = `${contact.mathematics.href}?text=${encodeURIComponent(contact.mathematics.message)}`;
  return (
    <div className="contact-page">
      <ContentContainer>
        <header className="contact-hero">
          <AnimatedReveal distance={12}>
            <p className="contact-eyebrow"><span aria-hidden="true">01</span>Get in touch</p>
            <h1>{contact.heading}</h1>
          </AnimatedReveal>
          <AnimatedReveal className="contact-hero-copy" delay={0.06} distance={10}>
            <p className="contact-subheading">{contact.subheading}</p>
            <p className="contact-introduction">{contact.introduction}</p>
          </AnimatedReveal>
        </header>

        <section className="contact-section" aria-labelledby="contact-information">
          <div className="contact-section-heading"><p className="contact-eyebrow"><span aria-hidden="true">02</span>Direct contact</p><h2 id="contact-information">Contact information.</h2></div>
          <div className="contact-direct-grid">{contact.direct.map((channel, index) => <AnimatedReveal key={channel.platform} delay={index * 0.05} distance={10}><ContactCard channel={channel} /></AnimatedReveal>)}</div>
        </section>

        <section className="contact-section" aria-labelledby="contact-social">
          <div className="contact-section-heading"><p className="contact-eyebrow"><span aria-hidden="true">03</span>Elsewhere</p><h2 id="contact-social">Social profiles.</h2></div>
          <div className="contact-social-grid">{contact.social.map((channel, index) => <AnimatedReveal key={channel.platform} delay={(index % 2) * 0.05} distance={10}><ContactCard channel={channel} /></AnimatedReveal>)}</div>
        </section>

        <section className="contact-section contact-message-section" aria-labelledby="contact-message-heading">
          <div className="contact-section-heading"><p className="contact-eyebrow"><span aria-hidden="true">04</span>A new conversation</p><h2 id="contact-message-heading">Send a message.</h2><p className="contact-section-description">A few details are all it takes to start.</p></div>
          <AnimatedReveal distance={10}><ContactForm email={contact.email} /></AnimatedReveal>
        </section>

        <section className="contact-section contact-mathematics" aria-labelledby="contact-mathematics">
          <AnimatedReveal distance={10}>
            <div className="contact-mathematics-panel">
              <div className="contact-section-heading"><p className="contact-eyebrow"><span aria-hidden="true">05</span>For students & parents</p><h2 id="contact-mathematics">{contact.mathematics.heading}</h2></div>
              <div className="contact-mathematics-copy"><p>{contact.mathematics.subject}</p><p className="contact-class-formats">{contact.mathematics.formats}</p><a className="editorial-button editorial-button--primary contact-class-button" href={mathematicsHref} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" size={19} /><span>{contact.mathematics.button}</span><ArrowUpRight aria-hidden="true" size={18} /><span className="sr-only"> (opens WhatsApp in a new tab)</span></a></div>
            </div>
          </AnimatedReveal>
        </section>
      </ContentContainer>
    </div>
  );
}
