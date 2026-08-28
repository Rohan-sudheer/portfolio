import { Award, GraduationCap, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import { experienceItems } from "@/lib/data/experience";
import { educationItems } from "@/lib/data/education";
import { certifications } from "@/lib/data/certifications";

export default function Experience() {
  return (
    <section id="experience" className="scroll-offset relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Positions, education, and certifications."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          <RevealOnScroll className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5 text-foreground">
              <Users size={18} className="text-accent-400" />
              <h3 className="text-base font-semibold">Positions of Responsibility</h3>
            </div>
            <div className="space-y-4">
              {experienceItems.map((item) => (
                <GlassCard key={item.org} className="p-6" tiltEnabled={false}>
                  <p className="text-sm font-semibold text-foreground">{item.role}</p>
                  <p className="text-sm text-accent-400 mt-0.5">{item.org}</p>
                  <p className="text-xs text-muted mt-1">{item.period}</p>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{item.description}</p>
                </GlassCard>
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5 text-foreground">
              <GraduationCap size={18} className="text-accent-400" />
              <h3 className="text-base font-semibold">Education</h3>
            </div>
            <div className="space-y-4">
              {educationItems.map((item) => (
                <GlassCard key={item.institution} className="p-6" tiltEnabled={false}>
                  <p className="text-sm font-semibold text-foreground">{item.institution}</p>
                  <p className="text-sm text-accent-400 mt-0.5">{item.degree}</p>
                  <p className="text-xs text-muted mt-1">{item.period}</p>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{item.detail}</p>
                </GlassCard>
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5 text-foreground">
              <Award size={18} className="text-accent-400" />
              <h3 className="text-base font-semibold">Certifications</h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <GlassCard key={cert.title} className="p-6" tiltEnabled={false}>
                  <p className="text-sm font-semibold text-foreground leading-snug">{cert.title}</p>
                  <p className="text-sm text-muted mt-1">{cert.issuer}</p>
                </GlassCard>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
