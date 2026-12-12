'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ConnectModal } from '@/app/_components/connect-modal';
import { ContactForm } from '@/app/_components/contact-form';
import { Icon } from '@/app/_components/icon';
import { ThemeToggle } from '@/app/_components/ThemeToggle';
import { useScrollSpy } from '@/app/_components/use-scroll-spy';

import { certifications, education, experience, navItems, personalInfo, socialLinks } from '@/app/_data/portfolio';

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
    icon: 'solar:smartphone-linear',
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

const sections = navItems.filter((item) => item.href !== '/#home');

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
  const { active } = useScrollSpy(sections);

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-5 sm:px-8 lg:grid lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
      {/* ===== SIDEBAR: who, what, where to go (fixed on wide screens) ===== */}
      <header id="home" className="flex flex-col gap-8 pt-14 pb-10 lg:sticky lg:top-0 lg:h-screen lg:py-16">
        <div className="space-y-5">
          <Image
            src="/portfolio/khem-profile.jpg"
            alt="Portrait of Khem Seangleng"
            width={160}
            height={160}
            priority
            className="h-24 w-24 rounded-full border border-[color:var(--border-soft)] object-cover"
          />
          <div className="space-y-2">
            <h1 className="font-display text-4xl sm:text-5xl">{personalInfo.name}</h1>
            <p className="text-lg font-medium text-[color:var(--text-soft)]">
              {personalInfo.role} · {personalInfo.location}
            </p>
          </div>
          <p className="max-w-sm leading-relaxed text-[color:var(--text-soft)]">
            I build web products end to end, from the interface to the API and database. Tech lead at TheCoAuthor, and
            building Deffier, a desktop workspace for AI coding agents.
          </p>
        </div>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="space-y-3">
            {sections.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`group flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] ${
                    i === active ? 'text-[color:var(--text-strong)]' : 'text-[color:var(--text-muted)]'
                  } hover:text-[color:var(--text-strong)]`}
                >
                  <span
                    className={`h-px transition-all ${
                      i === active ? 'w-12 bg-[color:var(--accent)]' : 'w-6 bg-[color:var(--text-muted)]'
                    } group-hover:w-12`}
                  />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-5 lg:mt-auto">
          <div className="flex flex-wrap gap-3">
            <a href={personalInfo.resumeUrl} download="Khem_Seangleng_CV.pdf" className="button-primary">
              <Icon icon="solar:download-minimalistic-linear" width={18} />
              Download CV
            </a>
            <button type="button" onClick={() => setIsConnectOpen(true)} className="button-secondary">
              <Icon icon="solar:qr-code-linear" width={18} />
              Links &amp; QR
            </button>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="text-[color:var(--text-muted)] hover:text-[color:var(--accent)]"
                aria-label={item.label}
              >
                <Icon icon={item.icon} width={20} />
              </a>
            ))}
            <span className="ml-auto">
              <ThemeToggle />
            </span>
          </div>
        </div>
      </header>

      {/* ===== CONTENT ===== */}
      <main className="space-y-24 pb-16 lg:py-16">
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

        <section id="projects" className="scroll-mt-16">
          <SectionTitle eyebrow="Projects" title="Things I've built" />

          {/* featured: the current product */}
          <article className="panel mb-8 overflow-hidden">
            <div className="relative aspect-[16/9] border-b border-[color:var(--border-soft)]">
              <Image
                src={featured.image ?? ''}
                alt={`${featured.title} website`}
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-3 p-6">
              <p className="eyebrow">Current product</p>
              <div>
                <h3 className="text-xl font-semibold">{featured.title}</h3>
                <p className="text-sm text-[color:var(--text-muted)]">{featured.kind}</p>
              </div>
              <p className="leading-relaxed text-[color:var(--text-soft)]">{featured.summary}</p>
              <Stack items={featured.stack} />
              <ProjectLink project={featured} />
            </div>
          </article>

          <div className="space-y-8">
            {projects.map((project) => (
              <article
                key={project.title}
                className="grid gap-4 border-t border-[color:var(--border-soft)] pt-8 sm:grid-cols-[200px_1fr] sm:gap-6"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--accent-soft)]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(min-width: 640px) 200px, 100vw"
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
