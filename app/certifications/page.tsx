import type { Metadata } from 'next';
import Link from 'next/link';

import { Icon } from '@/app/_components/icon';
import { certifications } from '@/app/_data/portfolio';

export const metadata: Metadata = {
  title: 'Certifications | Khem Seangleng',
  description: 'Courses and certifications completed by Khem Seangleng.',
};

export default function CertificationsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-16 sm:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--accent)] hover:underline"
      >
        <Icon icon="solar:arrow-left-linear" width={16} />
        Khem Seangleng
      </Link>

      <header className="mt-10 mb-12 space-y-3">
        <p className="eyebrow">Certifications</p>
        <h1 className="font-display text-4xl sm:text-5xl">Courses and certifications</h1>
        <p className="text-[color:var(--text-soft)]">
          Courses I&apos;ve completed alongside my degree. Each one links to its certificate.
        </p>
      </header>

      <ul className="divide-y divide-[color:var(--border-soft)] border-y border-[color:var(--border-soft)]">
        {certifications.map((cert) => (
          <li key={`${cert.title}-${cert.issuer}`} className="flex items-start justify-between gap-6 py-5">
            <div className="space-y-1">
              <h2 className="font-semibold">{cert.title}</h2>
              <p className="text-sm text-[color:var(--text-muted)]">
                {cert.issuer} · {cert.year}
              </p>
              <p className="text-sm text-[color:var(--text-soft)]">{cert.focus}</p>
            </div>
            <a
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary shrink-0"
              aria-label={`View certificate: ${cert.title}`}
            >
              View
              <Icon icon="solar:arrow-right-up-linear" width={16} />
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
