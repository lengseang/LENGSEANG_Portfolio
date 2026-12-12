'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/app/_components/icon';
import { ThemeToggle } from '@/app/_components/ThemeToggle';
import { personalInfo } from '@/app/_data/portfolio';

const pageUrl = 'https://www.lengseang.dev/links';
const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(pageUrl)}&color=000000&bgcolor=ffffff&margin=12`;

const links = [
  { label: 'Portfolio', value: 'lengseang.dev', href: '/', icon: 'solar:user-linear' },
  { label: 'LinkedIn', value: 'khem-seangleng', href: personalInfo.linkedIn, icon: 'simple-icons:linkedin' },
  { label: 'GitHub', value: 'github.com/lengseang', href: personalInfo.github, icon: 'simple-icons:github' },
  { label: 'Deffier', value: 'deffier.com', href: 'https://deffier.com/', icon: 'solar:monitor-linear' },
  {
    label: 'TheCoAuthor',
    value: 'thecoauthor.com',
    href: 'https://thecoauthor.com/',
    icon: 'solar:pen-new-square-linear',
  },
  { label: 'Telegram', value: '@LegendOfLeng', href: personalInfo.telegram, icon: 'simple-icons:telegram' },
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: 'solar:letter-linear' },
  {
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`,
    icon: 'solar:phone-linear',
  },
];

function downloadVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Khem;Seangleng;;;',
    'FN:Khem Seangleng',
    `TITLE:${personalInfo.role}`,
    `TEL;TYPE=CELL,VOICE:${personalInfo.phone.replace(/[^+\d]/g, '')}`,
    `EMAIL;TYPE=PREF,INTERNET:${personalInfo.email}`,
    `URL:${personalInfo.website}`,
    `URL;TYPE=LinkedIn:${personalInfo.linkedIn}`,
    `URL;TYPE=GitHub:${personalInfo.github}`,
    'END:VCARD',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([vcard], { type: 'text/vcard;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Khem_Seangleng.vcf';
  a.click();
  URL.revokeObjectURL(url);
}

export default function LinksPage() {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(pageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="mx-auto min-h-screen max-w-md px-5 py-10">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-[color:var(--accent)] hover:underline">
          lengseang.dev
        </Link>
        <ThemeToggle />
      </div>

      <header className="mt-10 flex flex-col items-center gap-3 text-center">
        <Image
          src="/portfolio/khem-profile.jpg"
          alt="Portrait of Khem Seangleng"
          width={112}
          height={112}
          priority
          className="h-24 w-24 rounded-full border border-[color:var(--border-soft)] object-cover"
        />
        <h1 className="font-display text-2xl">{personalInfo.name}</h1>
        <p className="text-sm text-[color:var(--text-soft)]">
          {personalInfo.role} · {personalInfo.location}
        </p>
      </header>

      <div className="mt-6 grid grid-cols-3 gap-2">
        <button type="button" onClick={downloadVCard} className="button-secondary px-2 text-xs">
          <Icon icon="solar:user-plus-linear" width={16} />
          Save contact
        </button>
        <a href={personalInfo.resumeUrl} download="Khem_Seangleng_CV.pdf" className="button-secondary px-2 text-xs">
          <Icon icon="solar:download-minimalistic-linear" width={16} />
          CV
        </a>
        <button type="button" onClick={() => setShowQR((v) => !v)} className="button-secondary px-2 text-xs">
          <Icon icon="solar:qr-code-linear" width={16} />
          {showQR ? 'Hide QR' : 'QR code'}
        </button>
      </div>

      {showQR && (
        <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--surface)] p-5">
          {/* biome-ignore lint/performance/noImgElement: external QR image, no optimisation needed */}
          <img src={qrImageUrl} alt="QR code for this page" width={200} height={200} className="rounded-lg" />
          <button
            type="button"
            onClick={handleCopy}
            className="text-xs font-semibold text-[color:var(--accent)] hover:underline"
          >
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </div>
      )}

      <ul className="mt-6 space-y-3">
        {links.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="panel flex items-center gap-4 px-4 py-3"
            >
              <Icon icon={item.icon} width={20} className="text-[color:var(--accent)]" />
              <span className="flex-1">
                <span className="block text-sm font-semibold">{item.label}</span>
                <span className="block text-xs text-[color:var(--text-muted)]">{item.value}</span>
              </span>
              <Icon icon="solar:arrow-right-up-linear" width={16} className="text-[color:var(--text-muted)]" />
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
