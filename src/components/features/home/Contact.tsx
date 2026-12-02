"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Loader2,
  CheckCircle,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to send message");

      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      toast.success("Message sent — I'll get back to you.");
    } catch {
      toast.error("Could not send that right now. Try again, or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const socials = [
    siteConfig.social.github && {
      href: siteConfig.social.github,
      label: "GitHub",
      Icon: Github,
      handle: `@${siteConfig.githubUsername}`,
    },
    siteConfig.social.linkedin && {
      href: siteConfig.social.linkedin,
      label: "LinkedIn",
      Icon: Linkedin,
      handle: "LinkedIn",
    },
    siteConfig.social.twitter && {
      href: siteConfig.social.twitter,
      label: "X / Twitter",
      Icon: Twitter,
      handle: "X / Twitter",
    },
  ].filter(Boolean) as {
    href: string;
    label: string;
    Icon: typeof Github;
    handle: string;
  }[];

  return (
    <section id="contact" className="relative border-t border-border/60">
      <div className="container mx-auto max-w-6xl px-4 py-24 md:py-32 lg:px-8">
        <div className="grid gap-16 md:grid-cols-12">
          {/* Left column — intro */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="md:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="label-mono">05 — Contact</span>
              <span className="h-px flex-1 max-w-[80px] bg-border" />
            </div>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              Let&apos;s <em className="not-italic text-primary">talk</em>.
            </h2>
            <p className="mt-6 max-w-sm text-muted-foreground text-balance">
              Working on something interesting, or hiring for one?
              Drop a note — I read every message.
            </p>

            {/* Direct email */}
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-foreground underline underline-offset-4 decoration-primary/60 hover:decoration-primary"
            >
              <Mail className="h-4 w-4" />
              {siteConfig.email}
            </a>

            {/* Socials */}
            {socials.length > 0 && (
              <div className="mt-10">
                <div className="label-mono mb-3">Elsewhere</div>
                <ul className="space-y-2">
                  {socials.map(({ href, Icon, handle, label }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Icon className="h-4 w-4" />
                        <span className="font-mono">{handle}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>

          {/* Right column — form */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-7"
          >
            <div className="rounded-xl border border-border bg-card/40 p-6 md:p-8">
              {isSubmitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <CheckCircle className="mb-4 h-10 w-10 text-primary" />
                  <h3 className="font-display text-2xl">Message sent.</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    Thanks for the note. I&apos;ll reply within a day or two.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 rounded-full"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    className="pointer-events-none absolute h-0 w-0 opacity-0"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid gap-5 md:grid-cols-2">
                    <Field
                      label="Name"
                      id="contact-name"
                      name="name"
                      placeholder="Jane Smith"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    <Field
                      label="Email"
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </div>

                  <Field
                    label="Subject"
                    id="contact-subject"
                    name="subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="label-mono mb-2 block"
                    >
                      Message
                    </label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell me about the project or role."
                      className="min-h-[140px]"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="group h-11 rounded-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  ...rest
}: {
  label: string;
  id: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="label-mono mb-2 block">
        {label}
      </label>
      <Input id={id} required {...rest} />
    </div>
  );
}
