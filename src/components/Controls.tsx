import { useEffect, useRef, useState } from 'react';
import { Music, Music2, Share2, Languages, CalendarDays } from 'lucide-react';
import { useLang } from '@/lib/lang';
import { SITE, WEDDING } from '@/config/site';
import { useToast } from '@/lib/toast';
import { copyText } from '@/lib/clipboard';

/* ── Web Audio soft instrumental ambience (generated, no file) ───────────── */

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

class Ambience {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  timer: number | null = null;
  suspendTimer: number | null = null;
  step = 0;

  // Warm pad: I – vi – IV – V in C, with a soft plucked melody on top
  chords = [
    [130.8, 261.6, 329.6, 392.0], // C
    [110.0, 220.0, 261.6, 329.6], // Am
    [87.3, 174.6, 220.0, 261.6], // F
    [98.0, 196.0, 246.9, 293.7], // G
  ];

  private playChord = () => {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    const chord = this.chords[this.step % this.chords.length];
    this.step++;
    chord.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = i === 0 ? 'sine' : 'triangle';
      o.frequency.value = f;
      o.detune.value = (i - 1.5) * 5;
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(i === 0 ? 0.06 : 0.035 / i, now + 1.6);
      g.gain.linearRampToValueAtTime(0, now + 6.4);
      o.connect(g).connect(master);
      o.start(now);
      o.stop(now + 6.6);
    });
    // gentle arpeggiated bell notes
    chord.slice(1).forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t0 = now + 0.4 + i * 0.9;
      o.type = 'sine';
      o.frequency.value = f * 2;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.025, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.2);
      o.connect(g).connect(master);
      o.start(t0);
      o.stop(t0 + 2.3);
    });
    this.timer = window.setTimeout(this.playChord, 5200);
  };

  start() {
    if (this.suspendTimer) window.clearTimeout(this.suspendTimer);
    this.suspendTimer = null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);
    }
    const ctx = this.ctx;
    const master = this.master!;
    void ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2);
    if (!this.timer) this.playChord();
  }

  stop() {
    if (this.timer) window.clearTimeout(this.timer);
    this.timer = null;
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    this.master.gain.cancelScheduledValues(ctx.currentTime);
    this.master.gain.setValueAtTime(this.master.gain.value, ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    this.suspendTimer = window.setTimeout(() => {
      void ctx.suspend();
    }, 500);
  }

  dispose() {
    this.stop();
    void this.ctx?.close();
    this.ctx = null;
    this.master = null;
  }
}

/* ── Floating audio toggle ────────────────────────────────────────────────── */

export function AudioToggle() {
  const [on, setOn] = useState(false);
  const engRef = useRef<Ambience | null>(null);

  useEffect(() => {
    engRef.current = new Ambience();
    return () => {
      engRef.current?.dispose();
      engRef.current = null;
    };
  }, []);

  const toggle = () => {
    if (!engRef.current) return;
    if (on) engRef.current.stop();
    else engRef.current.start();
    setOn((v) => !v);
  };

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Pause music" : "Play music"}
      aria-pressed={on}
      className="fixed right-3 top-3 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-wine/70 text-gold backdrop-blur-md transition hover:bg-wine/90"
    >
      {on ? <Music2 size={17} className="animate-pulse" /> : <Music size={17} />}
    </button>
  );
}

/* ── Sticky bottom pill bar ───────────────────────────────────────────────── */

export function PillBar() {
  const { lang, toggle, t, pick } = useLang();
  const toast = useToast();

  const scrollToEvents = () => {
    document.getElementById('celebrations')?.scrollIntoView({ behavior: 'smooth' });
  };

  const share = async () => {
    const data = {
      title: SITE.title,
      text: pick(WEDDING.wording.share),
      url: window.location.href,
    };
    // Native share sheet on touch devices; copy-link on desktop
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (touch && navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (e) {
        if ((e as DOMException)?.name === 'AbortError') return; // user cancelled
      }
    }
    if (await copyText(window.location.href)) {
      toast(t('Invitation link copied', 'निमंत्रण लिंक कॉपी हो गया'));
    } else {
      toast(t('Could not copy link', 'लिंक कॉपी नहीं हो सका'));
    }
  };

  return (
    <>
      <nav className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 whitespace-nowrap flex -translate-x-1/2 items-center gap-1 rounded-full border border-gold/35 bg-wine/85 p-1.5 shadow-2xl backdrop-blur-md">
        <button
          onClick={scrollToEvents}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-cream transition hover:bg-gold/15 hover:text-gold"
        >
          <CalendarDays size={13} />
          {t('Events', 'कार्यक्रम')}
        </button>
        <button
          onClick={share}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-cream transition hover:bg-gold/15 hover:text-gold"
        >
          <Share2 size={13} />
          {t('Share', 'शेयर')}
        </button>
        <button
          onClick={toggle}
          className="flex items-center gap-1.5 rounded-full border border-gold/30 px-4 py-2 text-xs font-medium tracking-wide text-gold transition hover:bg-gold/15"
        >
          <Languages size={13} />
          {lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}
        </button>
      </nav>
    </>
  );
}

