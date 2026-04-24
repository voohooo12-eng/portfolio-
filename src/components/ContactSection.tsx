import { Reveal } from "./Reveal";
import { useState } from "react";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at top, color-mix(in oklab, var(--gold) 22%, transparent) 0%, transparent 55%), radial-gradient(ellipse at bottom right, color-mix(in oklab, var(--navy) 12%, transparent) 0%, transparent 50%)",
        }}
      />
      <div className="mx-auto max-w-5xl px-6 md:px-10 grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-gold mb-6">— Get in touch</p>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
            Begin your <em className="not-italic text-gold">project</em>.
          </h2>
          <p className="mt-8 text-foreground/70 leading-relaxed">
            Tell us a little about your space and intentions. We respond to every enquiry within
            two working days.
          </p>
          <div className="mt-10 space-y-2 text-foreground/80">
            <p className="eyebrow text-foreground/55">Studio</p>
            <p>14 Marais Street, Paris 75004</p>
            <p>hello@idesign.studio</p>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="bg-card/80 backdrop-blur p-8 md:p-12 border border-border space-y-6"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Name" name="name" />
              <Field label="Email" name="email" type="email" />
            </div>
            <Field label="Project location" name="loc" />
            <div>
              <label className="eyebrow text-foreground/60 block mb-3">Tell us about it</label>
              <textarea
                rows={5}
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="eyebrow bg-navy text-cream px-8 py-4 hover:bg-gold hover:text-navy transition-colors duration-500"
            >
              {sent ? "Thank you — we'll be in touch" : "Send enquiry"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="eyebrow text-foreground/60 block mb-3">{label}</label>
      <input
        type={type}
        name={name}
        className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
      />
    </div>
  );
}
