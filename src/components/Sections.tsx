import type { ReactNode } from "react";
import { LINKS } from "../site";
import { useMediaQuery } from "../lib/useMediaQuery";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] uppercase tracking-[0.24em] text-muted">{children}</p>
  );
}

const RECOGNITION = [
  {
    title: "National Green Earth Challenge",
    detail: "National-Level Semi-Finalist",
  },
  {
    title: "IIT Kharagpur Composit Ideathon 2026",
    detail: "3rd Prize",
  },
  {
    title: "ISSD Research Sprint 2026",
    detail: "Winner",
  },
];

function AboutCover() {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-[220px] flex-col justify-between px-5 pb-5 pt-3 md:min-h-[280px] md:px-10 md:pb-8 md:pt-6"
    >
      <span className="text-[9px] uppercase tracking-[0.24em] text-muted">
        Profile
      </span>
      <p className="mt-8 text-[clamp(3.2rem,8vw,6.5rem)] font-bold uppercase leading-[0.78] tracking-[-0.05em] text-ink">
        About
        <br />
        Me
      </p>
    </div>
  );
}

function ProfileCard() {
  return (
    <article aria-labelledby="about-title" className="grid md:grid-cols-[36%_1fr]">
      {/* Portrait sits flush to the card edge and dissolves into the paper. */}
      <div className="relative aspect-[6/5] overflow-hidden sm:aspect-[5/4] md:aspect-auto md:h-auto md:min-h-[460px]">
        <img
          src="/images/priya-portrait.webp"
          alt="Priya Manna"
          draggable={false}
          className="about-portrait absolute inset-0 h-full w-full object-cover object-[50%_6%] md:object-[50%_18%]"
        />
      </div>

      <div className="flex flex-col justify-center px-5 pb-6 pt-4 md:px-9 md:py-8 lg:px-11 lg:py-9">
        <div>
          <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-muted md:text-[11px]">
            About Me
          </p>
          <h2
            id="about-title"
            className="mt-2 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[0.94] tracking-[-0.02em] text-ink md:mt-2.5"
          >
            Priya Manna
          </h2>
          <p className="mt-2.5 text-[10.5px] font-medium uppercase leading-[1.6] tracking-[0.15em] text-charcoal/80 md:mt-3 md:text-[11.5px]">
            Computer Engineering Student
            <span aria-hidden="true" className="mx-1.5 text-ink/35">·</span>
            Creative Technologist
          </p>
          <p className="mt-3.5 max-w-[56ch] text-[15px] font-normal leading-[1.68] text-charcoal md:mt-4 md:text-[16px]">
            Exploring the intersection of AI, software development and creative
            design. I enjoy turning ideas into meaningful digital experiences.
          </p>
        </div>

        <div className="mt-5 grid gap-5 border-t border-line pt-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-8 md:mt-7 md:pt-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted md:text-[10.5px]">
              Education
            </p>
            <p className="mt-2 text-[14px] font-semibold leading-[1.45] text-ink md:text-[15px]">
              B.E. Computer Engineering
            </p>
            <p className="mt-1 text-[13px] font-normal leading-[1.5] text-charcoal/85 md:text-[14px]">
              Thakur College of Engineering &amp; Technology (TCET)
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted md:text-[10.5px]">
              Recognition
            </p>
            <ul className="mt-2 space-y-2">
              {RECOGNITION.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-2.5 text-[13px] leading-[1.5] text-charcoal md:text-[14px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.62em] h-px w-2.5 shrink-0 bg-ink/35"
                  />
                  <span>
                    <span className="font-medium text-ink">{item.title}</span>
                    <span className="text-charcoal/75"> — {item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 border-t border-line pt-4 md:mt-6 md:pt-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted md:text-[10.5px]">
            Technical Interests
          </p>
          <p className="mt-2 text-[13.5px] font-medium leading-[1.65] tracking-[0.01em] text-ink md:text-[14.5px]">
            AI/ML <span aria-hidden="true" className="mx-1.5 text-muted">·</span>
            Full Stack Development
            <span aria-hidden="true" className="mx-1.5 text-muted">·</span>
            UI/UX
            <span aria-hidden="true" className="mx-1.5 text-muted">·</span>
            Creative Technology
          </p>
        </div>

        <div className="mt-5 md:mt-6">
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center bg-ink px-5 py-3 text-[10.5px] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/40 md:px-6 md:py-3.5 md:text-[11px]"
          >
            View Resume
          </a>
        </div>
      </div>
    </article>
  );
}

export function About() {
  // Keep the stack on phones too; only tune the pin for the shorter viewport.
  const compact = useMediaQuery("(max-width: 767px)");

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-sheet relative z-[2] scroll-mt-20 border-t border-line bg-paper md:scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="surface-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto w-full max-w-[1240px] px-5 pb-12 pt-14 md:px-10 md:py-24 lg:px-12">
        <ScrollStack
          className="about-stack"
          useWindowScroll
          smoothScroll={false}
          snap={false}
          stackPosition={compact ? "4%" : "14%"}
          holdDistance={compact ? 0 : 380}
          itemDistance={compact ? 32 : 52}
          itemStackDistance={compact ? 14 : 30}
          itemScale={0.04}
          baseScale={0.96}
          dimAmount={0.12}
        >
          <ScrollStackItem itemClassName="about-card about-cover">
            <AboutCover />
          </ScrollStackItem>
          <ScrollStackItem itemClassName="about-card">
            <ProfileCard />
          </ScrollStackItem>
        </ScrollStack>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="contact-stack section-sheet relative z-[3] flex scroll-mt-20 items-center border-t border-line bg-paper py-16 md:scroll-mt-24 md:pb-20 md:pt-28"
    >
      <div className="mx-auto w-full max-w-[1700px] px-5 md:px-10 lg:px-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow>Contact</Eyebrow>
          </div>
          <div className="md:col-span-8">
            <h2 className="max-w-[20ch] text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Let&rsquo;s make something thoughtful.
            </h2>
            <a
              href={LINKS.email}
              className="mt-8 inline-block border-b border-ink/30 pb-1 text-[clamp(1rem,1.6vw,1.25rem)] transition-colors duration-300 hover:border-ink"
            >
              Say hello
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative z-[4] border-t border-line bg-paper">
      <div className="mx-auto flex max-w-[1700px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-[10px] uppercase tracking-[0.2em] text-muted md:px-10 lg:px-16">
        <span>© {new Date().getFullYear()} Priya Manna</span>
        <span>Portfolio — built with code &amp; care</span>
      </div>
    </footer>
  );
}
