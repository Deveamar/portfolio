import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { contactLinks } from "../data";
import { UiIcon, Reveal, SectionLabel } from "./ui";
import { useIsMobile } from "../hooks/useMediaQuery";

const toneCircle = {
  primary: "bg-primary-container/25 text-primary",
  secondary: "bg-secondary-container/25 text-secondary",
  tertiary: "bg-tertiary-container/25 text-tertiary",
  whatsapp: "bg-[#25D366]/15 text-[#25D366]",
};

export default function Contact() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.15 });

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative w-full overflow-hidden py-space-xl lg:py-24"
    >
      {isMobile ? (
        <motion.div
          aria-hidden="true"
          className="hero-glow-primary pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full"
          animate={
            reduced || !inView
              ? { opacity: 0.6, scale: 1 }
              : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.1, 1] }
          }
          transition={
            reduced || !inView
              ? { duration: 0.3 }
              : { duration: 14, repeat: Infinity, ease: "easeInOut" }
          }
        />
      ) : (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-primary-container/15 blur-3xl"
          animate={
            reduced || !inView
              ? { opacity: 0.6, scale: 1 }
              : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.1, 1] }
          }
          transition={
            reduced || !inView
              ? { duration: 0.3 }
              : { duration: 14, repeat: Infinity, ease: "easeInOut" }
          }
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal className="flex max-w-3xl flex-col gap-space-lg">
          <div>
            <SectionLabel>04 / Colaboración</SectionLabel>
            <h2 className="mt-space-xs font-headline-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
              ¿Construimos algo juntos?
            </h2>
            <p className="mt-space-sm font-body-md text-body-md text-on-surface-variant">
              Si tienes una idea que quieres materializar, un negocio que digitalizar
              o si necesitas ayuda con tu proyecto, puedes contactarme y agendaremos una entrevista.
            </p>
          </div>

          <div className="flex flex-col gap-space-md">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-space-md rounded-lg border border-hairline bg-surface-container/80 p-space-md shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-hairline-strong hover:bg-surface-container-high hover:shadow-lg"
              >
                <div className="flex min-w-0 items-center gap-space-md">
                  <div
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${toneCircle[link.tone]}`}
                  >
                    <UiIcon
                      name={
                        link.icon === "mail"
                          ? "mail"
                          : link.icon === "call"
                            ? "phone"
                            : "whatsapp"
                      }
                      className="text-[20px]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      {link.label}
                    </div>
                    <div className="truncate font-title-md text-title-md text-on-surface">
                      {link.value}
                    </div>
                  </div>
                </div>
                <UiIcon
                  name={link.external ? "external" : "right"}
                  className="shrink-0 text-on-surface-variant transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
