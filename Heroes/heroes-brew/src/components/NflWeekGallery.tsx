/**
 * FILE: NflWeekGallery.tsx
 * PURPOSE: Current NFL week slate (game-of-the-week first) + home teaser.
 * Renders nothing once the week in src/lib/nfl-week.ts has ended.
 */
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, MapPin, Tv, X } from 'lucide-react';
import {
  NFL_DISCLAIMER,
  NFL_WEEK,
  getGameOfTheWeek,
  isNflWeekCurrent,
  type NflGame,
} from '@/lib/nfl-week';

interface GalleryProps {
  /** Optional heading override. */
  heading?: string;
  /** Hide the intro blurb (used when the parent page already said it). */
  compact?: boolean;
}

export default function NflWeekGallery({
  heading = `NFL Week ${NFL_WEEK.number}`,
  compact = false,
}: GalleryProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [story, setStory] = useState(false);
  const open = NFL_WEEK.games.find((p) => p.id === openId) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const openPoster = (id: string) => {
    setStory(false);
    setOpenId(id);
  };

  if (!isNflWeekCurrent()) return null;

  return (
    <section id="nfl-week" className="bg-card border border-border rounded-lg p-6">
      <header className="mb-5">
        <p className="text-accent font-semibold tracking-wide uppercase text-sm">
          NFL Week {NFL_WEEK.number} · Carlsbad Village
        </p>
        <h2 className="text-xl font-bold text-foreground mt-1">{heading}</h2>
        {!compact && (
          <p className="text-foreground/80 mt-2 leading-relaxed">
            Watch every game on 16 TVs at American Heroes &amp; Brew — walk-ins welcome,
            300 Carlsbad Village Dr. Kickoffs in PT. Soft fan watch-party only.
          </p>
        )}
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/70">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-accent" /> 300 Carlsbad Village Dr
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tv size={14} className="text-accent" /> 16 TVs · walk-ins welcome
          </span>
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {NFL_WEEK.games.map((poster) => (
          <li key={poster.id} className={poster.featured ? 'sm:col-span-2' : undefined}>
            <PosterCard poster={poster} onOpen={() => openPoster(poster.id)} />
          </li>
        ))}
      </ul>

      <p className="mt-5 text-xs text-muted leading-relaxed">{NFL_DISCLAIMER}</p>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${open.away} at ${open.home} poster`}
          onClick={() => setOpenId(null)}
        >
          <div
            className="relative w-full max-w-md rounded-lg border border-border bg-card p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {open.eyebrow}
                </p>
                <p className="font-bold text-foreground">
                  {open.away} at {open.home}
                </p>
                <p className="text-sm text-foreground/70">{open.when}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                className="rounded-md border border-border p-1.5 text-muted hover:text-foreground"
                aria-label="Close poster"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mb-3 flex gap-2">
              <button
                type="button"
                onClick={() => setStory(false)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold ${
                  !story ? 'bg-accent text-white' : 'bg-card-hover text-foreground/80'
                }`}
              >
                Feed 4:5
              </button>
              <button
                type="button"
                onClick={() => setStory(true)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold ${
                  story ? 'bg-accent text-white' : 'bg-card-hover text-foreground/80'
                }`}
              >
                Story 9:16
              </button>
            </div>
            <div className={`relative mx-auto overflow-hidden rounded-md bg-black ${story ? 'aspect-[9/16] max-h-[70vh]' : 'aspect-[4/5] max-h-[70vh]'}`}>
              <Image
                src={(story ? open.storySrc : open.feedSrc)!}
                alt={`${open.away} at ${open.home} AHAB watch-party ${story ? 'story' : 'feed'} poster`}
                fill
                className="object-contain"
                sizes="(min-width: 480px) 28rem, 100vw"
              />
            </div>
            <p className="mt-3 text-xs text-muted">{NFL_DISCLAIMER}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function PosterCard({ poster, onOpen }: { poster: NflGame; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={poster.feedSrc ? onOpen : undefined}
      className={`w-full text-left overflow-hidden rounded-lg border bg-background/40 transition-colors ${
        poster.local
          ? 'border-sports/50 ring-1 ring-sports/30 hover:border-sports'
          : 'border-border hover:border-accent/40'
      }`}
    >
      {poster.feedSrc && (
      <div className="relative mx-auto max-w-md aspect-[4/5] bg-black">
        <Image
          src={poster.feedSrc}
          alt={`${poster.away} at ${poster.home} watch party at American Heroes & Brew — ${poster.when}`}
          fill
          className="object-cover"
          sizes="(min-width: 640px) 28rem, 100vw"
        />
      </div>
      )}
      <div className="p-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">
          {poster.eyebrow}
        </p>
        <p className="mt-0.5 font-bold text-foreground">
          {poster.away} at {poster.home}
        </p>
        <p className="text-sm text-foreground/80">{poster.when}</p>
        <p className="text-xs text-muted mt-0.5">{poster.note}</p>
      </div>
    </button>
  );
}

/** Home-page game-of-the-week card pointing at the /watch slate. */
export function NflHomeTeaser() {
  if (!isNflWeekCurrent()) return null;
  const game = getGameOfTheWeek();

  return (
    <Link
      href="/watch#nfl-week"
      className="mb-4 flex flex-col sm:flex-row overflow-hidden rounded-lg border border-sports/40 bg-card hover:border-sports/70 transition-colors group"
    >
      {game.feedSrc && (
        <div className="relative aspect-[4/5] sm:aspect-auto sm:w-40 shrink-0 bg-black">
          <Image
            src={game.feedSrc}
            alt={`${game.away} at ${game.home} game of the week poster`}
            fill
            className="object-cover"
            sizes="(min-width: 640px) 160px, 100vw"
          />
        </div>
      )}
      <div className="p-4 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-sports">
          Game of the Week · NFL Week {NFL_WEEK.number}
        </p>
        <h3 className="text-lg font-bold text-foreground mt-1 group-hover:text-accent transition-colors">
          {game.away} at {game.home}
        </h3>
        <p className="text-sm text-foreground/75 mt-1">
          {game.when}. Walk-ins welcome · 16 TVs · 300 Carlsbad Village Dr.
        </p>
        <p className="inline-flex items-center gap-1 text-sm text-accent mt-3">
          See all Week {NFL_WEEK.number} games <ChevronRight size={14} />
        </p>
      </div>
    </Link>
  );
}
