"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MapPin, Send, XCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { sendEnquiry } from "@/lib/emailjs";
import { CONTACT_EMAIL, PROJECT_TYPES } from "@/lib/constants";
import { EnquiryFormData } from "@/types";

type Status = "idle" | "submitting" | "success" | "error";

const initialForm: EnquiryFormData = {
  name: "",
  email: "",
  projectType: PROJECT_TYPES[0],
  message: "",
  honeypot: "",
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Contact() {
  const [form, setForm] = useState<EnquiryFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormData, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function validate(): boolean {
    const next: Partial<Record<keyof EnquiryFormData, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!isValidEmail(form.email)) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (form.honeypot) return; // silently drop bot submissions
    if (!validate()) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      await sendEnquiry(form);
      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  function handleChange<K extends keyof EnquiryFormData>(key: K, value: EnquiryFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section id="contact" className="scroll-offset relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Have a project in mind?"
          description="Whether it's a full-time role, a freelance build, or a research collaboration — send an enquiry and I'll get back to you."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <RevealOnScroll className="lg:col-span-2">
            <GlassCard className="p-8 h-full" tiltEnabled={false}>
              <h3 className="text-base font-semibold text-foreground mb-6">Direct contact</h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  data-cursor-hover
                  className="flex items-center gap-3 text-sm text-muted hover:text-foreground transition-colors"
                >
                  <Mail size={16} className="text-accent-400 shrink-0" />
                  {CONTACT_EMAIL}
                </a>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <MapPin size={16} className="text-accent-400 shrink-0" />
                  Chennai, India
                </div>
              </div>
              <p className="mt-8 text-sm text-muted leading-relaxed">
                I typically respond within 1–2 business days. For anything urgent, email
                works best.
              </p>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="lg:col-span-3">
            <GlassCard className="p-8" tiltEnabled={false}>
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <CheckCircle2 size={40} className="text-success mb-4" />
                  <p className="text-lg font-semibold text-foreground">Message sent</p>
                  <p className="mt-2 text-sm text-muted max-w-sm">
                    Thanks for reaching out — I&apos;ll get back to you shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    data-cursor-hover
                    className="mt-6 text-sm font-medium text-accent-400 hover:text-accent-500 cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <input
                    type="text"
                    name="company"
                    value={form.honeypot}
                    onChange={(e) => handleChange("honeypot", e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-muted mb-2">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-400/60 transition-colors"
                        placeholder="Your name"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-error">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-muted mb-2">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-400/60 transition-colors"
                        placeholder="you@example.com"
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-error">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-xs font-medium text-muted mb-2">
                      What&apos;s this about?
                    </label>
                    <select
                      id="projectType"
                      value={form.projectType}
                      onChange={(e) => handleChange("projectType", e.target.value)}
                      className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent-400/60 transition-colors"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-surface">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-muted mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-400/60 transition-colors resize-none"
                      placeholder="Tell me a bit about the project or opportunity..."
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-error">{errors.message}</p>}
                  </div>

                  {status === "error" && (
                    <div className="flex items-start gap-2 text-sm text-error bg-error/10 border border-error/20 rounded-xl px-4 py-3">
                      <XCircle size={16} className="shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <MagneticButton type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
                    {status === "submitting" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Send enquiry
                      </>
                    )}
                  </MagneticButton>
                </form>
              )}
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
