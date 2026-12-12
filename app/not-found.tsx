import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-5 text-center">
      <p className="eyebrow">404</p>
      <h1 className="font-display text-3xl">Page not found</h1>
      <p className="text-[color:var(--text-soft)]">This page doesn&apos;t exist or has moved.</p>
      <Link href="/" className="button-primary mt-2">
        Back to home
      </Link>
    </main>
  );
}
