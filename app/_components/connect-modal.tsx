'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/app/_components/icon';
import { personalInfo } from '@/app/_data/portfolio';

type ConnectModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const [activeTab, setActiveTab] = useState<'links' | 'qr'>('links');
  const [copied, setCopied] = useState(false);

  const qrUrl = 'https://www.lengseang.dev/links';
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(qrUrl)}&color=000000&bgcolor=ffffff&margin=12`;

  function handleCopy() {
    navigator.clipboard.writeText(qrUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadVCard() {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Khem;Seangleng;;;',
      'FN:Khem Seangleng',
      'TITLE:Full-Stack Developer',
      'ORG:Software Engineering',
      `TEL;TYPE=CELL,VOICE:${personalInfo.phone.replace(/[^+\d]/g, '')}`,
      `EMAIL;TYPE=PREF,INTERNET:${personalInfo.email}`,
      `URL:${personalInfo.website}`,
      `URL;TYPE=LinkedIn:${personalInfo.linkedIn}`,
      `URL;TYPE=GitHub:${personalInfo.github}`,
      `URL;TYPE=Telegram:${personalInfo.telegram}`,
      'NOTE:Full-Stack Developer proficient in React, Vue, Next.js, and NestJS.',
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Khem_Seangleng.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  const linkItems = [
    {
      title: 'LinkedIn',
      handle: 'khem-seangleng',
      href: personalInfo.linkedIn,
      icon: 'simple-icons:linkedin',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
    {
      title: 'GitHub',
      handle: 'github.com/lengseang',
      href: personalInfo.github,
      icon: 'simple-icons:github',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
    {
      title: 'thecoauthor.com',
      badge: 'Writing platform',
      handle: 'thecoauthor.com',
      href: 'https://www.thecoauthor.com',
      icon: 'solar:compass-bold-duotone',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
    {
      title: 'Deffier',
      badge: 'Desktop app',
      handle: 'deffier.com',
      href: 'https://deffier.com/',
      icon: 'solar:monitor-bold-duotone',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
    {
      title: 'Portfolio Website',
      handle: 'lengseang.dev',
      href: '/',
      icon: 'solar:laptop-bold-duotone',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
    {
      title: 'Telegram',
      handle: '@LegendOfLeng',
      href: personalInfo.telegram,
      icon: 'simple-icons:telegram',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
    {
      title: 'Email',
      handle: personalInfo.email,
      href: `mailto:${personalInfo.email}?subject=Opportunity%20Inquiry%20for%20Khem%20Seangleng`,
      icon: 'solar:letter-bold-duotone',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
    {
      title: 'Direct Call',
      handle: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`,
      icon: 'solar:phone-calling-rounded-bold-duotone',
      color: 'hover:border-[color:var(--accent)] text-[color:var(--accent)]',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/15 bg-[color:var(--surface)] text-[color:var(--text-strong)] shadow-2xl"
          >
            {/* Header */}
            <div className="relative border-b border-black/[0.08] dark:border-white/10 p-5">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="absolute right-3.5 top-3.5 flex h-7 w-7 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.03] dark:border-white/10 dark:bg-white/5 text-[color:var(--text-muted)] transition hover:text-[color:var(--text-strong)]"
              >
                <Icon icon="solar:close-circle-bold" width={16} />
              </button>

              <div className="flex items-center gap-3 pr-8">
                <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl border border-black/[0.08] bg-black/[0.03] dark:border-white/15 dark:bg-white/5 shadow-md">
                  <Image
                    src="/portfolio/khem-profile.jpg"
                    alt={personalInfo.name}
                    fill
                    className="object-cover object-top"
                    sizes="48px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-base font-bold font-display text-[color:var(--text-strong)]">
                      {personalInfo.name}
                    </h2>
                    <span className="flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
                  </div>
                  <p className="text-xs text-[color:var(--accent)] font-medium">{personalInfo.role}</p>
                </div>
              </div>

              {/* Tabs Switcher */}
              <div className="mt-3.5 flex rounded-lg border border-black/[0.08] bg-black/[0.04] dark:border-white/10 dark:bg-black/30 p-1 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveTab('links')}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 transition-all duration-200 ${
                    activeTab === 'links'
                      ? 'bg-white shadow-sm text-slate-900 dark:bg-white/10 dark:text-[color:var(--text-strong)]'
                      : 'text-[color:var(--text-muted)] hover:text-[color:var(--text-soft)]'
                  }`}
                >
                  <Icon icon="solar:link-circle-bold-duotone" width={14} />
                  Links
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('qr')}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 transition-all duration-200 ${
                    activeTab === 'qr'
                      ? 'bg-white shadow-sm text-slate-900 dark:bg-white/10 dark:text-[color:var(--text-strong)]'
                      : 'text-[color:var(--text-muted)] hover:text-[color:var(--text-soft)]'
                  }`}
                >
                  <Icon icon="solar:qr-code-bold-duotone" width={14} />
                  QR code
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-4 sm:p-5 space-y-3">
              {activeTab === 'links' ? (
                <>
                  <div className="space-y-2">
                    {linkItems.map((item) => {
                      const isExternal =
                        item.href.startsWith('http') || item.href.startsWith('mailto:') || item.href.startsWith('tel:');
                      const LinkComponent = isExternal ? 'a' : Link;

                      return (
                        <LinkComponent
                          key={item.title}
                          href={item.href}
                          target={
                            isExternal && !item.href.startsWith('mailto:') && !item.href.startsWith('tel:')
                              ? '_blank'
                              : undefined
                          }
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          onClick={() => {
                            if (!isExternal) onClose();
                          }}
                          className={`group flex items-center justify-between rounded-xl border border-[color:var(--border-soft)] p-2.5 ${item.color}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[color:var(--accent-soft)]">
                              <Icon icon={item.icon} width={17} />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[color:var(--text-strong)] truncate">
                                {item.title}
                              </p>
                              <p className="truncate font-mono text-[10px] text-[color:var(--text-muted)]">
                                {item.handle}
                              </p>
                            </div>
                          </div>
                          <Icon
                            icon="solar:arrow-right-up-linear"
                            width={14}
                            className="text-[color:var(--text-muted)] group-hover:text-[color:var(--text-strong)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                          />
                        </LinkComponent>
                      );
                    })}
                  </div>

                  {/* Dual Action Bottom Bar */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[color:var(--border-soft)]">
                    <button
                      type="button"
                      onClick={downloadVCard}
                      className="button-secondary flex items-center justify-center gap-1.5 py-2 text-xs font-semibold"
                    >
                      <Icon icon="solar:user-plus-bold-duotone" width={14} />
                      Save contact
                    </button>
                    <a
                      href="/Khem_Seangleng_CV.pdf"
                      download="Khem_Seangleng_CV.pdf"
                      className="button-primary flex items-center justify-center gap-1.5 py-2 text-xs font-semibold"
                    >
                      <Icon icon="solar:document-text-bold-duotone" width={14} />
                      Download CV
                    </a>
                  </div>
                </>
              ) : (
                /* QR Code Tab */
                <div className="flex flex-col items-center text-center space-y-3 py-1">
                  <div className="relative rounded-xl bg-white p-2.5 border border-[color:var(--border-soft)]">
                    {/* biome-ignore lint/performance/noImgElement: external QR image */}
                    <img
                      src={qrImageUrl}
                      alt="QR Code to Khem Seangleng Links"
                      width={180}
                      height={180}
                      className="rounded-lg aspect-square"
                    />
                  </div>

                  <p className="text-xs text-[color:var(--text-muted)] max-w-xs">
                    Scan to open all my links on your phone.
                  </p>

                  <div className="flex w-full items-center justify-between rounded-lg border border-[color:var(--border-soft)] p-1.5 text-xs">
                    <span className="truncate font-mono text-[11px] text-[color:var(--text-soft)] pl-2">{qrUrl}</span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex items-center gap-1 rounded bg-[color:var(--accent-soft)] px-2 py-1 text-[11px] font-medium text-[color:var(--accent)]"
                    >
                      <Icon icon={copied ? 'solar:check-circle-bold' : 'solar:copy-bold-duotone'} width={13} />
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="grid w-full grid-cols-2 gap-2">
                    <a
                      href={qrImageUrl}
                      download="Khem_Seangleng_CV_QR.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-secondary flex items-center justify-center gap-1.5 py-2 text-xs font-semibold"
                    >
                      <Icon icon="solar:download-bold-duotone" width={14} />
                      Save QR image
                    </a>
                    <Link
                      href="/links"
                      onClick={onClose}
                      className="button-primary flex items-center justify-center gap-1.5 py-2 text-xs font-semibold"
                    >
                      <Icon icon="solar:arrow-right-up-linear" width={14} />
                      Open /links
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
