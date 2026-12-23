import { useState } from "react";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { Reveal } from "./Reveal";

const inputClass =
  "w-full rounded-xl border border-muted-foreground/70 bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-[border-color,box-shadow] duration-150 outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15";

const labelClass = "text-sm font-medium";

export const ContactSection = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | error
  const sending = status === "sending";

  // Sent with fetch, because Netlify answers a normal submit with its own
  // success page. Without JavaScript the form still posts the usual way.
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
    } catch {
      setStatus("error");
      return;
    }
    form.reset();
    setStatus("idle");
    window.location.assign("/thanks/");
  };

  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
        <Reveal className="flex flex-col gap-6">
          <h2 className="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] md:text-7xl">
            Get in <span className="text-primary">touch.</span>
          </h2>
          <p className="max-w-[42ch] leading-relaxed text-muted-foreground">
            Have a project in mind or just want to say hi? My inbox is always
            open.
          </p>
          <ul className="flex flex-col gap-2 pt-2">
            <li>
              <a
                href="https://linkedin.com/in/til-stegmueller"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group inline-flex items-center gap-3 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin className="size-4" aria-hidden="true" />
                linkedin.com/in/til-stegmueller
              </a>
            </li>
            <li>
              <a
                href="https://github.com/tillit92"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group inline-flex items-center gap-3 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="size-4" aria-hidden="true" />
                github.com/tillit92
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          {/* Netlify form, registered by public/contact.html: field names must match */}
          <form
            name="contact"
            method="POST"
            action="/thanks/"
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 md:p-8"
          >
            <input type="hidden" name="form-name" value="contact" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  className={inputClass}
                  placeholder="Jana Meier…"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  className={inputClass}
                  placeholder="jana@example.ch…"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className={`${inputClass} resize-y`}
                placeholder="Tell me about your project…"
              />
            </div>

            <p role="alert" className="text-sm empty:hidden">
              {status === "error" &&
                "Your message could not be sent. Please try again, or write to me on LinkedIn."}
            </p>

            <button
              type="submit"
              aria-disabled={sending}
              className="focus-ring group inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-foreground px-6 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] aria-disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send Message"}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
