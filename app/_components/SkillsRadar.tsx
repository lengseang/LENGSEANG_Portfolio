'use client';

import { motion } from 'framer-motion';
import { MotionItem, MotionReveal, MotionStagger } from './motion';

interface StackGroup {
  domain: string;
  badge: string;
  technologies: {
    name: string;
    level: string;
    shippedIn: string;
  }[];
}

const stackGroups: StackGroup[] = [
  {
    domain: 'Frontend & Client Architecture',
    badge: 'Web & Interface',
    technologies: [
      { name: 'Next.js 15 (App Router)', level: 'Core Framework', shippedIn: 'thecoauthor, angkormind' },
      { name: 'React & TypeScript', level: 'Primary Language', shippedIn: 'thecoauthor, angkormind, alauna' },
      { name: 'Vue.js & Nuxt', level: 'Full-Stack Framework', shippedIn: 'neuralsh, reedar' },
      { name: 'Tailwind CSS', level: 'Design Systems & Tokens', shippedIn: 'thecoauthor, angkormind' },
      { name: 'Tiptap & Canvas API', level: 'Rich Editors & Workspaces', shippedIn: 'thecoauthor, angkormind' },
      { name: 'Framer Motion', level: 'Kinetic UI & Physics', shippedIn: 'thecoauthor, portfolio' },
    ],
  },
  {
    domain: 'Backend & System Design',
    badge: 'Services & APIs',
    technologies: [
      { name: 'NestJS & Express.js', level: 'API Microservices', shippedIn: 'thecoauthor, neuralshield' },
      { name: 'Python 3.12 (FastAPI)', level: 'Streaming Daemons', shippedIn: 'livresignals, angkormind' },
      { name: 'BullMQ & Redis', level: 'Queues & In-Memory Cache', shippedIn: 'thecoauthor, livresignals' },
      { name: 'WebSockets & Server Events', level: 'Real-Time Streaming', shippedIn: 'livresignals, thecoauthor' },
      { name: 'Role-Based Access (RBAC)', level: 'Auth & Route Guards', shippedIn: 'thecoauthor, prestige alliance' },
      { name: 'REST & Webhook Handlers', level: 'Integration Architecture', shippedIn: 'bs express, thecoauthor' },
    ],
  },
  {
    domain: 'Data Architecture & Storage',
    badge: 'Persistence',
    technologies: [
      { name: 'PostgreSQL (Prisma ORM)', level: 'Primary Relational DB', shippedIn: 'thecoauthor, neuralshield' },
      { name: 'Redis In-Memory', level: 'Distributed Cache & Pub/Sub', shippedIn: 'livresignals, thecoauthor' },
      { name: 'AWS S3 (Sharp Proxy)', level: 'Dynamic Media Pipelines', shippedIn: 'thecoauthor' },
      { name: 'Firebase', level: 'Cloud Store & Auth', shippedIn: 'active projects' },
      { name: 'MySQL & Relational Schemas', level: 'Relational Modeling', shippedIn: 'reedar, bs express' },
    ],
  },
  {
    domain: 'Mobile, Cloud & Observability',
    badge: 'Infrastructure',
    technologies: [
      { name: 'React Native & Expo', level: 'Cross-Platform Mobile', shippedIn: 'alauna, bs express' },
      { name: 'Sentry', level: 'Error Diagnostics & Health', shippedIn: 'thecoauthor' },
      { name: 'PostHog', level: 'Product & Event Analytics', shippedIn: 'thecoauthor' },
      { name: 'Docker & Linux VPS', level: 'Daemon Hosting & PM2', shippedIn: 'thecoauthor, livresignals' },
      { name: 'Caddy & Cloudflare', level: 'Edge Ingress & SSL', shippedIn: 'thecoauthor, livresignals' },
      { name: 'Vercel & CI/CD', level: 'Edge Deployments', shippedIn: 'thecoauthor, portfolio' },
    ],
  },
];

export const SkillsRadar = () => {
  return (
    <section id="stack" className="border-y border-black/[0.06] dark:border-white/8">
      <div className="mx-auto max-w-6xl px-5 py-18 sm:px-6 lg:px-8 lg:py-24">
        <MotionReveal className="glass mb-12 w-fit max-w-3xl space-y-3 p-6 sm:p-8">
          <p className="eyebrow">Technical Arsenal</p>
          <h2 className="font-display text-4xl leading-none sm:text-5xl">Production Tech Stack</h2>
          <p className="max-w-2xl text-base sm:text-lg text-[color:var(--text-soft)]">
            Verified technologies, runtimes, and architectural patterns proven across shipping applications.
          </p>
        </MotionReveal>

        <MotionStagger className="grid gap-6 md:grid-cols-2">
          {stackGroups.map((group) => (
            <MotionItem key={group.domain}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className="panel p-6 sm:p-7 space-y-5 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-black/[0.05] dark:border-white/8 pb-3">
                    <h3 className="text-lg font-bold font-display text-[color:var(--text-strong)]">{group.domain}</h3>
                    <span className="text-[11px] font-mono text-[color:var(--text-muted)]">{group.badge}</span>
                  </div>

                  <div className="space-y-2.5">
                    {group.technologies.map((tech) => (
                      <div key={tech.name} className="flex items-baseline justify-between gap-3 text-xs">
                        <div className="min-w-0">
                          <span className="font-medium text-[color:var(--text-strong)]">{tech.name}</span>
                          <span className="text-[11px] font-mono text-[color:var(--text-muted)] block sm:inline sm:ml-2">
                            ({tech.shippedIn})
                          </span>
                        </div>
                        <span className="font-mono text-[color:var(--accent)] font-semibold flex-shrink-0">
                          {tech.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
};