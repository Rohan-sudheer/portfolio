import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const stats = [
  { value: "1", label: "Published patent" },
  { value: "8.48", label: "CGPA / 10" },
  { value: "4", label: "Certifications" },
  { value: "6", label: "Engineering domains" },
];

export default function About() {
  return (
    <section id="about" className="scroll-offset relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title="AI software engineer, building solutions that run in production."
        />

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <RevealOnScroll className="lg:col-span-3">
            <GlassCard className="p-8 sm:p-10" tiltEnabled={false}>
              <div className="flex items-center gap-5 mb-8">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-2xl font-semibold text-white shrink-0">
                  R
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">Rohan Sudheer</p>
                  <p className="text-sm text-muted">B.Tech CSE — AI & Robotics, VIT Chennai</p>
                </div>
              </div>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                I&apos;m a Computer Science Engineering student specializing in AI &amp; Robotics at
                Vellore Institute of Technology, Chennai, and I build software-first AI
                solutions — RAG pipelines, multi-agent LLM systems, and computer-vision
                platforms — designed to ship, not just demo. That means training the models,
                engineering the retrieval and agent logic around them, and building the backend
                APIs and web apps that put them in front of real users.
              </p>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                That same systems thinking extends into robotics and embedded work — sensor
                fusion, autonomous navigation, and a published patent — but the throughline across
                all of it is intelligent software: designing the architecture, not just the model.
              </p>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <GlassCard key={stat.label} className="p-6 text-center" tiltEnabled={false}>
                <p className="text-3xl sm:text-4xl font-semibold text-gradient">{stat.value}</p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </GlassCard>
            ))}
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
