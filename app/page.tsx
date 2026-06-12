import Link from 'next/link';
import { Terminal, AppWindow, Fingerprint, Eraser, Send } from 'lucide-react';
import { HeroRotator, type HeroVariant } from '@/components/hero-rotator';
import { ProblemsWeSolve } from '@/components/problems-we-solve';
import { ComposesWith } from '@/components/composes-with';

const CURL_INSTALL = 'curl -fsSL https://mae.sh/install | bash';
const APPMAESTRO_URL = 'https://appmaestro.ai';
const VERUM_URL = 'https://verum.sh';

const HERO_VARIANTS: HeroVariant[] = [
  {
    key: 'operator-led',
    label: 'Operator-led',
    pill: 'Local-first · CLI-shaped · Verum-signed',
    headline: (
      <>
        Writing intelligence that{' '}
        <span className="text-muted-foreground">never leaves your machine.</span>
      </>
    ),
    subhead:
      'mae is the CLI for writing-fingerprint extraction, dynamic redaction-at-rest, and signed publish pipelines. Composes with verum for custody. Composes with appmaestro for the visual surface.',
    ctas: {
      primary: { label: 'Install CLI', sub: 'bash, one line', href: '#install', icon: <Terminal className="size-4" /> },
      secondary: { label: 'Open Obsidian extension', sub: 'appmaestro.ai', href: APPMAESTRO_URL, icon: <AppWindow className="size-4" /> },
    },
  },
  {
    key: 'writer-led',
    label: 'Writer-led',
    pill: 'Writing intelligence that holds your voice',
    headline: (
      <>
        Your voice, fingerprinted. Your drafts, redacted at rest.{' '}
        <span className="text-muted-foreground">Your publish, signed.</span>
      </>
    ),
    subhead:
      'mae is the local-first writing layer. Voice-fingerprint extraction, dynamic redaction-at-rest, signed publish pipelines. Verum custody underneath. Obsidian extension on top.',
    ctas: {
      primary: { label: 'Install mae', sub: 'bash, one line', href: '#install', icon: <Terminal className="size-4" /> },
      secondary: { label: 'See it in Obsidian', sub: 'appmaestro.ai', href: APPMAESTRO_URL, icon: <AppWindow className="size-4" /> },
    },
  },
  {
    key: 'substrate-led',
    label: 'Substrate-led',
    pill: 'The writing layer of verum',
    headline: (
      <>
        Write locally. Redact at rest.{' '}
        <span className="text-muted-foreground">Sign on publish.</span>
      </>
    ),
    subhead:
      "mae is verum's writing-side primitive. Voice-fingerprint, dynamic redaction, signed publish pipelines. The same custody substrate, shaped for prose.",
    ctas: {
      primary: { label: 'Install mae', sub: 'bash, one line', href: '#install', icon: <Terminal className="size-4" /> },
      secondary: { label: 'See verum', sub: 'verum.sh', href: VERUM_URL, icon: <AppWindow className="size-4" /> },
    },
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Top nav */}
      <header className="border-b border-border/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2 font-mono text-sm tracking-tight">
            <span className="text-foreground">mae</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">v0.1</span>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href={VERUM_URL}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              verum
            </Link>
            <Link
              href={APPMAESTRO_URL}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              appmaestro
            </Link>
            <Link
              href="/docs"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Docs
            </Link>
            <Link
              href="https://github.com/ramene/mae"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </Link>
          </nav>
        </div>
      </header>

      <HeroRotator variants={HERO_VARIANTS} />

      {/* Install block */}
      <section
        id="install"
        className="mx-auto max-w-3xl border-y border-border/40 px-6 py-16"
      >
        <p className="mb-4 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Install on macOS or Linux
        </p>
        <pre className="overflow-x-auto rounded-lg border border-border/60 bg-secondary/40 p-5 text-sm">
          <code className="text-foreground">{CURL_INSTALL}</code>
        </pre>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Or <code className="font-mono">brew install ramene/tap/mae</code>. Or build from
          source. The CLI is the runtime. The Obsidian extension at{' '}
          <Link href={APPMAESTRO_URL} className="underline decoration-dotted underline-offset-4">
            appmaestro.ai
          </Link>{' '}
          is the visual surface.
        </p>
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<Fingerprint className="size-5" />}
            title="Voice-fingerprint extractor"
            body="5-layer privacy pipeline locks your literary voice across 8 modes at first draft. Stylometric drift detected per save. Authorship is provable, not asserted."
          />
          <FeatureCard
            icon={<Eraser className="size-5" />}
            title="Dynamic redaction-at-rest"
            body="PHI and entity patterns scrubbed on disk in real time. The vault file you read is the vault file the audit chain promises. No unredacted intermediates."
          />
          <FeatureCard
            icon={<Send className="size-5" />}
            title="Signed publish pipeline"
            body="Touch ID write-gate before publish. Every commit a cryptographic claim. Reader verifies against your public profile. Editor handoff revocable end-to-end."
          />
        </div>
      </section>

      {/* Problems we solve */}
      <ProblemsWeSolve />

      {/* Composes with verum + appmaestro */}
      <ComposesWith />

      {/* Lineage */}
      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <p className="text-xs text-muted-foreground">
          mae is the local-first writing layer of an operator-owned stack. The CLI lives at{' '}
          <Link
            href="https://github.com/ramene/mae"
            className="underline decoration-dotted underline-offset-4"
          >
            github.com/ramene/mae
          </Link>
          . The custody substrate lives at{' '}
          <Link
            href={VERUM_URL}
            className="underline decoration-dotted underline-offset-4"
          >
            verum.sh
          </Link>
          . The Obsidian extension and product live at{' '}
          <Link
            href={APPMAESTRO_URL}
            className="underline decoration-dotted underline-offset-4"
          >
            appmaestro.ai
          </Link>
          .
        </p>
      </section>

      <footer className="border-t border-border/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-muted-foreground">
          <span>mae.sh</span>
          <span>local-first · CLI-shaped · verum-signed</span>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-border">
      <div className="mb-3 inline-flex size-9 items-center justify-center rounded-lg bg-secondary/60 text-foreground">
        {icon}
      </div>
      <h3 className="mb-1.5 text-base font-semibold tracking-tight">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
