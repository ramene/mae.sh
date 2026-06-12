import Link from 'next/link';
import { ShieldCheck, AppWindow, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Composition = {
  icon: LucideIcon;
  name: string;
  href: string;
  tagline: string;
  scenarios: string[];
};

const COMPOSITIONS: Composition[] = [
  {
    icon: ShieldCheck,
    name: 'verum',
    href: 'https://verum.sh',
    tagline: 'Cryptographic custody substrate',
    scenarios: [
      'mae writes, verum encrypts. age recipients + Secure Enclave unlock, no key on disk in plaintext.',
      'mae produces the artifact, verum signs the claim. Operator-bound authorship, reader-verifiable against a public profile.',
      'mae redacts at rest, verum chains the entry. Every redaction is a SHA-256-linked audit record, anchored on-chain.',
    ],
  },
  {
    icon: AppWindow,
    name: 'appmaestro',
    href: 'https://appmaestro.ai',
    tagline: 'Obsidian extension and product surface',
    scenarios: [
      'mae is the CLI runtime. appmaestro is the visual surface. Same vault, same signed publish, same audit chain.',
      'Use mae directly from terminal, or open appmaestro for the Obsidian-native editor experience.',
      'Editor handoff, mobile companion, publish pipeline all land in appmaestro. mae stays the writer-facing scriptable layer.',
    ],
  },
];

export function ComposesWith() {
  return (
    <section className="mx-auto max-w-5xl border-t border-border/40 px-6 py-20">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Composes with
        </p>
        <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          mae is the writing layer.{' '}
          <span className="text-muted-foreground">
            verum holds the keys. appmaestro paints the surface.
          </span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {COMPOSITIONS.map((c) => (
          <CompositionCard key={c.name} {...c} />
        ))}
      </div>
    </section>
  );
}

function CompositionCard({
  icon: Icon,
  name,
  href,
  tagline,
  scenarios,
}: Composition) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-border">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded-lg bg-secondary/60 text-foreground">
            <Icon className="size-4" />
          </span>
          <div>
            <p className="font-mono text-sm font-semibold tracking-tight">{name}</p>
            <p className="font-mono text-xs text-muted-foreground">{tagline}</p>
          </div>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
        >
          Visit
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <ul className="space-y-3">
        {scenarios.map((s, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-foreground/40" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
