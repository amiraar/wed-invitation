'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { animate, createScope, splitText, stagger, utils } from 'animejs';
import { fadeUpVariant, staggerContainerVariant } from '@/lib/motion';
import { OrnamentDivider } from './Ornament';

type Props = {
  groomName: string;
  brideName: string;
  coverImageUrl: string;
  dateLabel: string;
  venueLine: string;
  /** True once the guest has opened the cover; the names are revealed then, not behind the cover. */
  opened: boolean;
};

// Letters start rising as the cover's curtains part (they slide out after 0.25s, over 1s).
const REVEAL_START_MS = 600;

/** Reveals both names letter by letter with Anime.js once the cover opens. */
function useNameReveal(opened: boolean) {
  const rootRef = useRef<HTMLDivElement>(null);
  const groomRef = useRef<HTMLHeadingElement>(null);
  const brideRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!opened) return;
    const scope = createScope({ root: rootRef, mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' } }).add(
      (self) => {
        if (self?.matches.reduceMotion || !groomRef.current || !brideRef.current) return;
        // splitText keeps a visually hidden copy of each name for screen readers and hides the letters.
        const chars = [...splitText(groomRef.current, { chars: true }).chars, ...splitText(brideRef.current, { chars: true }).chars];
        utils.set(chars, { opacity: 0, y: '0.35em' });
        animate(chars, { opacity: 1, y: 0, duration: 900, ease: 'outExpo', delay: stagger(45, { start: REVEAL_START_MS }) });
      }
    );
    // Reverts the animations and the split, restoring the original headings.
    return () => scope.revert();
  }, [opened]);

  return { rootRef, groomRef, brideRef };
}

function Divider() {
  return <OrnamentDivider className="text-hero-text/50" />;
}

export default function HeroSection({ groomName, brideName, coverImageUrl, dateLabel, venueLine, opened }: Props) {
  const { rootRef, groomRef, brideRef } = useNameReveal(opened);
  return (
    <section
      id="hero"
      className="section-anchor relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-24 text-center"
      style={{ background: 'var(--hero-bg)' }}
    >
      {coverImageUrl ? (
        <div className="absolute inset-0">
          <Image
            src={coverImageUrl}
            alt={`${groomName} & ${brideName}`}
            fill
            sizes="100vw"
            className="object-cover object-center opacity-40"
            priority
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, var(--hero-bg) 10%, rgba(0,0,0,0.35) 60%)' }}
          />
        </div>
      ) : (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(245,240,230,0.05) 1px, transparent 1px)',
            backgroundSize: '38px 38px'
          }}
        />
      )}

      <motion.div
        ref={rootRef}
        className="relative z-10 flex flex-col items-center"
        variants={staggerContainerVariant}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={fadeUpVariant}
          className="mb-7 text-[11px] uppercase tracking-[0.5em] text-hero-text/80"
        >
          Wedding Invitation
        </motion.p>

        <motion.div variants={fadeUpVariant} className="mb-5">
          <Divider />
        </motion.div>

        <motion.h1
          ref={groomRef}
          variants={fadeUpVariant}
          className="font-display font-light italic text-[var(--hero-text)]"
          style={{ fontSize: 'clamp(2.75rem, 9vw, 6.75rem)', lineHeight: 0.95 }}
        >
          {groomName || 'The Groom'}
        </motion.h1>

        <motion.p
          variants={fadeUpVariant}
          className="my-3 text-[11px] uppercase tracking-[0.6em] text-hero-text/80"
        >
          and
        </motion.p>

        <motion.h1
          ref={brideRef}
          variants={fadeUpVariant}
          className="mb-7 font-display font-light italic text-[var(--hero-text)]"
          style={{ fontSize: 'clamp(2.75rem, 9vw, 6.75rem)', lineHeight: 0.95 }}
        >
          {brideName || 'The Bride'}
        </motion.h1>

        <motion.div variants={fadeUpVariant} className="mb-7">
          <Divider />
        </motion.div>

        {dateLabel && (
          <motion.p
            variants={fadeUpVariant}
            className="text-sm uppercase tracking-[0.35em] text-[var(--hero-text)]"
          >
            {dateLabel}
          </motion.p>
        )}

        {venueLine && (
          <motion.p
            variants={fadeUpVariant}
            className="mt-2 text-xs uppercase tracking-[0.3em] text-hero-text/80"
          >
            {venueLine}
          </motion.p>
        )}
      </motion.div>

      <motion.div
        className="absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        animate={{ y: [0, 8, 0], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="h-9 w-px bg-gradient-to-b from-hero-text/45 to-transparent" />
        <p className="text-xs uppercase tracking-[0.3em] text-hero-text/80">Scroll</p>
      </motion.div>
    </section>
  );
}
