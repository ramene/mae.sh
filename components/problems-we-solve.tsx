'use client';

import { useState } from 'react';
import {
  Fingerprint,
  PenTool,
  Eraser,
  ShieldCheck,
  Send,
  Mail,
  Eye,
  FileCheck,
  Stethoscope,
  Newspaper,
  BookOpen,
  Workflow,
  GitBranch,
  Signature,
  FileSearch,
  Anchor,
  Users,
  Hash,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Scenario = { icon: LucideIcon; name: string; sub: string };
type Group = { title: string; items: Scenario[] };
type Taxonomy = { key: string; label: string; lede: string; groups: Group[] };

const TAXONOMIES: Taxonomy[] = [
  {
    key: 'outcome',
    label: 'Outcomes',
    lede: 'What mae actually delivers — the writing primitives that compose into a publish pipeline.',
    groups: [
      {
        title: 'Fingerprint',
        items: [
          {
            icon: Fingerprint,
            name: 'Voice-fingerprint extractor',
            sub: '5-layer privacy pipeline. 8 voice modes locked at first-draft. Pattern-anchor map persisted with operator signature.',
          },
          {
            icon: PenTool,
            name: 'Voice-mode locks',
            sub: 'First-draft literary fingerprints captured per mode. Stylometric drift detected on every save.',
          },
          {
            icon: GitBranch,
            name: 'Corpus-anchored claim',
            sub: 'Every artifact ties back to a signed corpus snapshot. Authorship is provable, not asserted.',
          },
        ],
      },
      {
        title: 'Redact',
        items: [
          {
            icon: Eraser,
            name: 'Dynamic redaction-at-rest',
            sub: 'PHI and entity patterns scrubbed on disk in real time. The vault file you can read is the vault file the audit chain promises.',
          },
          {
            icon: ShieldCheck,
            name: 'Encrypted summary, decisions, audit',
            sub: 'safeStorage crypto module + @noble/ciphers. Three encryption envelopes for the three artifact classes.',
          },
          {
            icon: Workflow,
            name: 'Bulk override with redaction',
            sub: 'Multi-select operator UI for batch redaction passes. Every override signed, logged, and rollback-recoverable.',
          },
        ],
      },
      {
        title: 'Publish',
        items: [
          {
            icon: Send,
            name: 'Signed publish pipeline',
            sub: 'Touch ID write-gate before publish. Every commit a cryptographic claim, every claim a verifiable signature.',
          },
          {
            icon: Mail,
            name: 'Editor pre-publish handoff',
            sub: 'Share the manuscript with an editor without sharing the substrate. Revocable, audit-trailed, never platform-mediated.',
          },
          {
            icon: FileCheck,
            name: 'Signed claim export',
            sub: 'Export a portable, verifiable proof-of-authorship envelope. Reader checks the signature against your public profile.',
          },
        ],
      },
      {
        title: 'Audit',
        items: [
          {
            icon: Hash,
            name: 'Operator-owned audit log',
            sub: 'Hash-chained SHA-256 entries for every read, write, redact, publish. The log lives in your repo, not a vendor database.',
          },
          {
            icon: Anchor,
            name: 'On-chain anchor',
            sub: 'Chain head anchored to an Ethereum-compatible chain via verum. Auditor verifies independently of you.',
          },
          {
            icon: FileSearch,
            name: 'Corpus viewer with claim provenance',
            sub: 'Inspect every artifact with its full audit history. Who signed, when, with which key, against what chain head.',
          },
        ],
      },
    ],
  },
  {
    key: 'audience',
    label: 'Audience',
    lede: 'Pick the writing seat you sit in — mae bends to fit your craft, not the other way around.',
    groups: [
      {
        title: 'Clinician-writer',
        items: [
          {
            icon: Stethoscope,
            name: 'PHI redacted on disk',
            sub: 'Patient identifiers scrubbed in your notes the moment you type them. The unredacted version never persists.',
          },
          {
            icon: ShieldCheck,
            name: 'BAA-grade audit chain',
            sub: 'Hash-chained, anchored on-chain, third-party verifiable. Compliance officer reads the chain head, not your screen.',
          },
          {
            icon: Send,
            name: 'Signed claim release',
            sub: 'Insurer, lab, lawyer, patient — every artifact you release carries an operator-signed receipt.',
          },
        ],
      },
      {
        title: 'Journalist',
        items: [
          {
            icon: Newspaper,
            name: 'Source protection',
            sub: 'Source talks to you end-to-end via verum recipients. No platform between you, no metadata on a vendor server.',
          },
          {
            icon: Eye,
            name: 'Draft custody',
            sub: 'Every interim version cryptographically attested. Subpoena-proof storyboard, not a Google Doc revision history.',
          },
          {
            icon: Signature,
            name: 'Verified authorship',
            sub: 'Sign every filing. Reader verifies the signature against your public profile, not your byline.',
          },
        ],
      },
      {
        title: 'Editor',
        items: [
          {
            icon: PenTool,
            name: 'Pre-publish review',
            sub: 'Receive the manuscript signed and dated. Annotate without extracting. Send back with audit trail intact.',
          },
          {
            icon: Eraser,
            name: 'Non-extractive feedback',
            sub: 'Comments and edits ride alongside the artifact without ever leaking the original off the writer device.',
          },
          {
            icon: Mail,
            name: 'Revocable share',
            sub: 'Writer revokes editor access with one click. Editor copy invalidates against the audit chain on next verify.',
          },
        ],
      },
      {
        title: 'Solo creator',
        items: [
          {
            icon: Fingerprint,
            name: 'Voice-fingerprint as moat',
            sub: 'Your literary voice fingerprinted across 8 modes. Anything published outside that fingerprint is detectably not yours.',
          },
          {
            icon: BookOpen,
            name: 'Authorship proof',
            sub: 'Every artifact signed at creation. Imitators copy the words. The signature does not transfer.',
          },
          {
            icon: Users,
            name: 'Publish on your terms',
            sub: 'No platform between you and your reader. Direct, signed, verifiable, audit-chained.',
          },
        ],
      },
    ],
  },
  {
    key: 'action',
    label: 'Actions',
    lede: 'The verbs mae gives you — composable primitives for the writing pipeline.',
    groups: [
      {
        title: 'Extract',
        items: [
          {
            icon: Fingerprint,
            name: 'Voice fingerprint',
            sub: '5-layer privacy pipeline. Stylometric anchors locked at first draft per voice mode.',
          },
          {
            icon: BookOpen,
            name: 'Pattern map',
            sub: 'Cross-corpus pattern extraction. Identify your recurring structures, your taglines, your rhythms.',
          },
          {
            icon: GitBranch,
            name: 'Lesson-card builder',
            sub: 'Transform any artifact into a teachable lesson card. mae-curriculae pipeline, signed at creation.',
          },
        ],
      },
      {
        title: 'Redact',
        items: [
          {
            icon: Eraser,
            name: 'On-disk scrub',
            sub: 'Dynamic redaction-at-rest. The vault file is the redacted file, always.',
          },
          {
            icon: ShieldCheck,
            name: 'Encrypted envelopes',
            sub: 'Three classes: summary, decisions, audit. Each encrypted with its own envelope, unlock-gated by biometric.',
          },
          {
            icon: Workflow,
            name: 'Regex + entity pipeline',
            sub: 'Pattern-based and entity-aware redaction passes. Composable, scriptable, audit-bound.',
          },
        ],
      },
      {
        title: 'Attest',
        items: [
          {
            icon: Signature,
            name: 'Signed authorship',
            sub: 'Every artifact bound to operator-identity via Ed25519. Verum-grade attestation embedded in publish.',
          },
          {
            icon: FileCheck,
            name: 'Corpus claim',
            sub: 'Sign a corpus snapshot. Prove "I authored these N pieces at time T" without revealing their contents.',
          },
          {
            icon: Fingerprint,
            name: 'Cross-platform binding',
            sub: 'Bind your verum identity to DNS, X, GitHub, on-chain pubkey. Authorship checks anywhere.',
          },
        ],
      },
      {
        title: 'Hand off',
        items: [
          {
            icon: Send,
            name: 'Signed release',
            sub: 'Biometric-gated artifact handoff. Recipient receives cryptographic receipt, sender keeps audit entry.',
          },
          {
            icon: Mail,
            name: 'Revocable share',
            sub: 'Editor or collaborator preview. Revoke without recall — the chain invalidates the access on next verify.',
          },
          {
            icon: Users,
            name: 'Quorum approval',
            sub: 'M-of-N threshold ceremony for high-stakes releases. Signed by quorum, anchored on-chain.',
          },
        ],
      },
    ],
  },
];

export function ProblemsWeSolve() {
  const [active, setActive] = useState(TAXONOMIES[0].key);
  const taxonomy = TAXONOMIES.find((t) => t.key === active) ?? TAXONOMIES[0];

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="mb-10 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Problems we solve
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Writing, framed three ways.
          </h2>
          <p className="mt-2 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground">
            {taxonomy.lede}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Scenario taxonomy"
          className="inline-flex rounded-lg border border-border/60 bg-secondary/40 p-1 text-sm"
        >
          {TAXONOMIES.map((t) => {
            const isActive = t.key === active;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t.key)}
                className={
                  isActive
                    ? 'rounded-md bg-background px-4 py-1.5 font-medium text-foreground shadow-sm transition-all'
                    : 'rounded-md px-4 py-1.5 text-muted-foreground transition-all hover:text-foreground'
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {taxonomy.groups.map((group) => (
          <div key={group.title}>
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {group.title}
            </p>
            <ul className="space-y-5">
              {group.items.map((item) => (
                <li key={item.name} className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary/60 text-foreground">
                    <item.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold tracking-tight">{item.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {item.sub}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
