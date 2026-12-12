'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ConnectModal } from '@/app/_components/connect-modal';
import { ContactForm } from '@/app/_components/contact-form';
import { Icon } from '@/app/_components/icon';
import { ThemeToggle } from '@/app/_components/ThemeToggle';

import { certifications, education, experience, personalInfo } from '@/app/_data/portfolio';

// Facts follow the CV (public/Khem_Seangleng_CV.pdf) and the live sites. Keep them in step.
type Project = {
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  image?: string;
  icon?: string;
  href?: string;
  linkLabel?: string;
};

const featured: Project = {
  title: 'Deffier',
  kind: 'Desktop app for Windows · deffier.com',
  summary:
    'A desktop workspace for running and coordinating several AI coding agents at once (Claude Code, Codex, Gemini CLI and Antigravity), each in its own git worktree. Agents post progress to a shared room, a verify step checks the diff and tests against the goal, and you review and merge. Built in Rust with a focus on developer experience and a very small footprint.',
  stack: ['Rust', 'TUI', 'Git worktrees', 'Windows'],
  image: '/portfolio/deffier.png',
  href: 'https://deffier.com/',
  linkLabel: 'deffier.com',
};

const projects: Project[] = [
  {
    title: 'TheCoAuthor',
    kind: 'Publishing platform · Tech lead',
    summary:
      'An open platform where anyone can write and share stories in English and Khmer, from explainers on Cambodian law and business to history, travel and personal stories. As tech lead I architected, deployed and maintain it end to end: the rich-text editor with auto-saved drafts, author pages, sign-in with role-based access, paid writer plans, database design, SEO and the live servers.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'JWT'],
    image: '/portfolio/thecoauthor.png',
    href: 'https://thecoauthor.com/',
    linkLabel: 'thecoauthor.com',
  },
  {
    title: 'Heng Heng Angkor Bridal',
    kind: 'Business website · Siem Reap',
    summary:
      'Website for a local bridal studio in Siem Reap: pre-wedding photo shoots at Angkor, wedding packages and a dress gallery, in Khmer, English and French. I focused on the visual design and user experience, optimised it for search, and set up Google Search Console for the business.',
    stack: ['Next.js', 'SEO', 'Google Search Console', 'Khmer / EN / FR'],
    image: '/portfolio/hengheng-angkor.png',
    href: 'https://www.henghengangkor.com/',
    linkLabel: 'henghengangkor.com',
  },
  {
    title: 'Neuralsh.com',
    kind: 'AI model analysis platform · Prestige Alliance',
    summary:
      'Front end for an AI model analysis platform, plus a large admin dashboard for storing and evaluating data, with role-based access and an SVG map.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    image: '/portfolio/neuralshield-ivs-thumb.png',
    href: 'https://ivs.neuralsh.com/',
    linkLabel: 'ivs.neuralsh.com',
  },
  {
    title: 'BS Express Driver App',
    kind: 'Logistics · BS Express Cambodia',
    summary:
      'React Native driver app for parcel delivery covering Branch-to-Branch, Branch-to-Customer and Customer-to-Branch flows. I redesigned the UI and structured the push notifications and status updates shared across the dashboard, driver and customer apps.',
    stack: ['React Native', 'UI design', 'Push notifications'],
    image: '/portfolio/bs-express-thumb.jpg',
  },
  {
    title: 'REEDAR',
    kind: 'Car rental web app',
    summary: 'Responsive Vue.js app for browsing and booking rental cars, with a short, simple booking flow.',
    stack: ['Vue.js', 'JavaScript', 'CSS'],
    image: '/portfolio/reedar-thumb.png',
    href: 'https://reedar.vercel.app/',
    linkLabel: 'reedar.vercel.app',
  },
  {
    title: 'Alauna',
    kind: 'Open-source Android app',
    summary:
      'A privacy-first AI companion app that runs 100% on the phone, with real-time chat and voice and no cloud costs.',
    stack: ['React Native', 'Android', 'On-device AI'],
    image: '/portfolio/alauna-thumb.jpg',
    href: 'https://github.com/lengseang/alauna',
    linkLabel: 'GitHub',
  },
];

const skills = [
  { group: 'Languages', items: 'JavaScript (ES6+), TypeScript' },
  { group: 'Front end', items: 'React, Next.js, Vue.js, Nuxt.js, Tailwind CSS' },
  { group: 'Back end', items: 'NestJS, Express, REST APIs, JWT and role-based access' },
  { group: 'Mobile', items: 'React Native' },
  { group: 'Databases', items: 'PostgreSQL, MySQL, SQL' },
  { group: 'Cloud', items: 'Vercel, Firebase, DigitalOcean, AWS' },
  { group: 'Quality & ops', items: 'SonarQube, Sentry, Snyk, Docker, Postman, Playwright, PostHog' },
  { group: 'Design & collaboration', items: 'Figma, Canva, Stitch, Git, GitHub' },
];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 space-y-2">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
    </div>
  );
}

function ProjectLink({ project }: { project: Project }) {
  if (!project.href) return null;
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--accent)] underline-offset-4 hover:underline"
    >
      {project.linkLabel ?? 'Visit'} <Icon icon="solar:arrow-right-up-linear" width={14} />
    </a>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md bg-[color:var(--accent-soft)] px-2 py-1 text-xs font-medium text-[color:var(--accent)]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  return (
    <div className="folio mx-auto max-w-7xl px-5 sm:px-10">
      <header id="home" className="masthead">
        <a href="#home" className="signature">
          <Image src="/portfolio/khem-profile.jpg" width={36} height={36} alt="" />
          Leng.
        </a>
        <nav aria-label="Portfolio navigation">
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </header>
      <main className="space-y-16 pb-12 sm:space-y-24">
        <section className="intro">
          <div>
            <p className="eyebrow">{personalInfo.role} &middot; Phnom Penh</p>
            <h1>
              Khem
              <br />
              <em>Seangleng.</em>
            </h1>
            <p className="intro-copy">
              I build tools for developers and publishing software for writers in English and Khmer.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="button-primary" href="#projects">
                Explore my work &darr;
              </a>
              <a className="button-secondary" href={personalInfo.resumeUrl} download>
                Download CV
              </a>
            </div>
          </div>
          <figure>
            <a className="feature-image" href={featured.href}>
              <Image
                src="/portfolio/deffier.png"
                width={1200}
                height={760}
                priority
                sizes="(min-width: 800px) 56vw, 92vw"
                alt="Deffier desktop workspace"
              />
            </a>
            <figcaption>
              <div>
                <h2>Deffier</h2>
                <p>One workspace for coordinating AI coding agents on Windows.</p>
              </div>
              <ProjectLink project={featured} />
            </figcaption>
          </figure>
        </section>
        <section id="projects">
          <h2 className="work-title">Selected work</h2>
          <div className="work-grid">
            {projects.map((project) => (
              <article key={project.title} className="work-entry">
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--accent-soft)]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(min-width: 760px) 45vw, 92vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <Icon
                      icon={project.icon ?? 'solar:code-linear'}
                      width={36}
                      className="text-[color:var(--accent)]"
                    />
                  )}
                </div>
                <div className="space-y-2">
                  <div>
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className="text-sm text-[color:var(--text-muted)]">{project.kind}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-[color:var(--text-soft)]">{project.summary}</p>
                  <Stack items={project.stack} />
                  <ProjectLink project={project} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-16">
          <SectionTitle eyebrow="About" title="About me" />
          <div className="space-y-4 leading-relaxed text-[color:var(--text-soft)]">
            <p>{personalInfo.shortBio}</p>
            <p>
              I&apos;m in my final year of a Bachelor of Computer Science at the Royal University of Phnom Penh. Before
              TheCoAuthor I was a full-stack developer at Prestige Alliance and worked on the driver app at BS Express
              Cambodia.
            </p>
            <p>{personalInfo.availability}.</p>
          </div>
        </section>

        <section id="experience" className="scroll-mt-16">
          <SectionTitle eyebrow="Experience" title="Where I've worked" />
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.organization} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-6">
                <p className="pt-0.5 text-xs font-semibold uppercase tracking-wide text-[color:var(--text-muted)]">
                  {job.period}
                </p>
                <div className="space-y-3">
                  <h3 className="font-semibold">
                    {job.title} · <span className="text-[color:var(--accent)]">{job.organization}</span>
                  </h3>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[color:var(--text-soft)]">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {job.skillsAcquired && <Stack items={job.skillsAcquired.slice(0, 4)} />}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="stack" className="scroll-mt-16">
          <SectionTitle eyebrow="Skills" title="Tools I work with" />
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.group} className="border-b border-[color:var(--border-soft)] pb-4">
                <dt className="text-sm font-semibold">{skill.group}</dt>
                <dd className="mt-1 text-sm text-[color:var(--text-soft)]">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className="scroll-mt-16 grid gap-12 sm:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Education" title="Education" />
            <ol className="space-y-6">
              {education.map((item) => (
                <li key={item.title + item.period}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[color:var(--text-muted)]">
                    {item.period}
                  </p>
                  <h3 className="mt-1 font-semibold">{item.title}</h3>
                  <p className="text-sm text-[color:var(--text-soft)]">{item.organization}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionTitle eyebrow="Certifications" title="Certifications" />
            <ul className="space-y-4">
              {certifications.slice(0, 6).map((cert) => (
                <li key={cert.title}>
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline-offset-4 hover:text-[color:var(--accent)] hover:underline"
                  >
                    {cert.title}
                  </a>
                  <p className="text-sm text-[color:var(--text-muted)]">
                    {cert.issuer} · {cert.year}
                  </p>
                </li>
              ))}
            </ul>
            <a
              href="/certifications"
              className="mt-5 inline-block text-sm font-semibold text-[color:var(--accent)] hover:underline"
            >
              All certifications →
            </a>
          </div>
        </section>

        <section id="contact" className="scroll-mt-16">
          <SectionTitle eyebrow="Contact" title="Get in touch" />
          <div className="grid gap-10 sm:grid-cols-[1fr_1.3fr]">
            <div className="space-y-3 text-sm text-[color:var(--text-soft)]">
              <p>The quickest way to reach me is email or Telegram.</p>
              <button type="button" className="button-secondary" onClick={() => setIsConnectOpen(true)}>
                Social links &amp; QR
              </button>
              <p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-semibold text-[color:var(--accent)] hover:underline"
                >
                  {personalInfo.email}
                </a>
              </p>
              <p>
                <a href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`} className="hover:underline">
                  {personalInfo.phone}
                </a>
              </p>
            </div>
            <ContactForm email={personalInfo.email} />
          </div>
        </section>

        <footer className="border-t border-[color:var(--border-soft)] pt-6 text-xs text-[color:var(--text-muted)]">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Built with Next.js.
        </footer>
      </main>

      <ConnectModal isOpen={isConnectOpen} onClose={() => setIsConnectOpen(false)} />
    </div>
  );
}
