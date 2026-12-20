import React, { useEffect, useState } from 'react';
import { ChevronDown, Music } from 'lucide-react';
import { audioManager } from '../utils/audioManager';

interface PacedButtonProps {
  delayMs: number;
  waitLabel?: string;
  onClick: () => void;
  className?: string;
  variant?: 'pastel' | 'twilight' | 'mint' | 'butter';
  resetKey?: string | number;
  children: React.ReactNode;
}

export const PacedButton: React.FC<PacedButtonProps> = ({
  delayMs,
  waitLabel = 'Menikmati momen sebentar...',
  onClick,
  className = '',
  variant = 'pastel',
  resetKey = 'default',
  children,
}) => {
  const [ready, setReady] = useState(delayMs <= 0);

  useEffect(() => {
    if (delayMs <= 0) {
      setReady(true);
      return;
    }
    setReady(false);
    const timer = window.setTimeout(() => {
      setReady(true);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs, resetKey]);

  const isTwilight = variant === 'twilight';

  const readyColors =
    variant === 'twilight'
      ? 'pixel-btn-twilight hover:bg-[#464c80]'
      : variant === 'mint'
      ? 'pixel-btn bg-mint text-ink hover:bg-[#bce8cf]'
      : variant === 'butter'
      ? 'pixel-btn bg-butter text-ink hover:bg-[#fae69d]'
      : 'pixel-btn bg-rose text-ink hover:bg-[#ec7ea3]';

  const waitColors = isTwilight
    ? 'border-2 border-twilight-border/80 bg-twilight-stage/90 text-twilight-muted rounded-lg font-body cursor-wait shadow-none'
    : 'border-2 border-ink/40 bg-stage text-ink-muted rounded-lg font-body cursor-wait shadow-none';

  return (
    <button
      type="button"
      disabled={!ready}
      aria-busy={!ready}
      onClick={() => {
        if (!ready) return;
        onClick();
      }}
      className={`relative overflow-hidden px-5 py-3.5 transition-all duration-700 ${
        ready ? readyColors : waitColors
      } ${className}`}
    >
      <span
        className={`relative z-10 inline-flex items-center justify-center gap-2 transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'text-[12px] font-medium opacity-90'
        }`}
      >
        {!ready && (
          <Music
            className={`h-3.5 w-3.5 animate-pulse ${
              isTwilight ? 'text-starlight' : 'text-rose-deep'
            }`}
            aria-hidden="true"
          />
        )}
        <span>{ready ? children : waitLabel}</span>
      </span>

      {!ready && delayMs > 0 && (
        <span
          key={`${resetKey}-${delayMs}`}
          aria-hidden="true"
          className={`pace-fill absolute bottom-0 left-0 h-[3px] w-full ${
            isTwilight ? 'bg-starlight/80' : 'bg-rose/85'
          }`}
          style={{ animationDuration: `${delayMs}ms` }}
        />
      )}
    </button>
  );
};

interface SoftRevealTextProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  resetKey?: string | number;
  className?: string;
  onComplete?: () => void;
}

export const SoftRevealText: React.FC<SoftRevealTextProps> = ({
  text,
  speedMs = 34,
  startDelayMs = 350,
  resetKey = 'default',
  className = '',
  onComplete,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    let current = 0;
    let intervalId: number | undefined;
    let completed = false;

    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= text.length && !completed) {
          completed = true;
          if (intervalId !== undefined) window.clearInterval(intervalId);
          onComplete?.();
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs, resetKey]);

  const finishNow = () => {
    if (count < text.length) {
      setCount(text.length);
      onComplete?.();
    }
  };

  return (
    <p
      onClick={finishNow}
      title={
        count < text.length
          ? 'Tap untuk langsung menampilkan seluruh teks'
          : undefined
      }
      className={`${count < text.length ? 'cursor-pointer' : ''} ${className}`}
    >
      <span>{text.slice(0, count)}</span>
      <span className="select-none opacity-0" aria-hidden="true">
        {text.slice(count)}
      </span>
    </p>
  );
};

interface PixelDialogBoxProps {
  speaker: string;
  pages: string[];
  resetKey?: string | number;
  speedMs?: number;
  variant?: 'pastel' | 'twilight';
  onAllRead?: () => void;
}

export const PixelDialogBox: React.FC<PixelDialogBoxProps> = ({
  speaker,
  pages,
  resetKey = 'dialog',
  speedMs = 32,
  variant = 'pastel',
  onAllRead,
}) => {
  const [pageIdx, setPageIdx] = useState(0);
  const [pageDone, setPageDone] = useState(false);
  const [canAdvance, setCanAdvance] = useState(false);

  useEffect(() => {
    setPageIdx(0);
    setPageDone(false);
    setCanAdvance(false);
  }, [resetKey]);

  useEffect(() => {
    if (!pageDone) {
      setCanAdvance(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setCanAdvance(true);
      if (pageIdx >= pages.length - 1) {
        onAllRead?.();
      }
    }, 850);
    return () => window.clearTimeout(timer);
  }, [pageDone, pageIdx, pages.length]);

  const isTwilight = variant === 'twilight';
  const currentText = pages[pageIdx] ?? '';
  const hasNext = pageIdx < pages.length - 1;

  const handleAdvance = () => {
    if (!hasNext || !canAdvance) return;
    if (!isTwilight) {
      audioManager.playClick();
    }
    setPageDone(false);
    setCanAdvance(false);
    setPageIdx((prev) => prev + 1);
  };

  return (
    <div
      className={`rounded-lg border-[2.5px] p-3 ${
        isTwilight
          ? 'border-twilight-border bg-twilight-stage/85 text-twilight-ink'
          : 'border-ink bg-stage text-ink shadow-[inset_0_2px_0_rgba(255,255,255,0.8)]'
      }`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span
          className={`rounded px-2 py-0.5 font-pixel text-[9px] tracking-wide ${
            isTwilight
              ? 'border border-starlight/60 bg-twilight-card text-starlight'
              : 'border border-ink bg-butter text-ink'
          }`}
        >
          {speaker}
        </span>
        <span
          className={`font-pixel text-[9px] ${
            isTwilight ? 'text-twilight-muted' : 'text-ink-muted'
          }`}
        >
          {pageIdx + 1}/{pages.length}
        </span>
      </div>

      <SoftRevealText
        text={currentText}
        speedMs={speedMs}
        startDelayMs={320}
        resetKey={`${resetKey}-${pageIdx}`}
        className="font-body text-[13.5px] leading-relaxed"
        onComplete={() => setPageDone(true)}
      />

      {hasNext && (
        <div className="mt-2 flex min-h-[26px] justify-end">
          {canAdvance && (
            <button
              type="button"
              onClick={handleAdvance}
              className={`animate-gentle-line inline-flex items-center gap-1 rounded border-2 px-2.5 py-1 font-pixel text-[10px] transition-transform active:translate-y-[1px] ${
                isTwilight
                  ? 'border-starlight bg-twilight-card text-starlight'
                  : 'border-ink bg-blush text-ink shadow-[0_2px_0_#4A3440]'
              }`}
            >
              <span>Lanjut Baca</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
