import React, { useRef, useState } from 'react';
import { PixelHeart, PixelLock, PixelStar } from '../components/PixelSprites';
import { DODGE_MESSAGES } from '../data/storyData';
import { audioManager } from '../utils/audioManager';

interface Scene0GateProps {
  onConfirm: () => void;
}

export const Scene0Gate: React.FC<Scene0GateProps> = ({ onConfirm }) => {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [noScale, setNoScale] = useState(1);
  const [accepted, setAccepted] = useState(false);

  const dodgeButton = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) e.preventDefault();
    if (accepted) return;
    audioManager.playDodge();

    const arena = arenaRef.current;
    const maxOffsetX = arena ? Math.max(40, arena.clientWidth / 2 - 58) : 95;

    let nextX = 0;
    let nextY = 0;
    for (let i = 0; i < 6; i++) {
      nextX = Math.round((Math.random() * 2 - 1) * maxOffsetX);
      nextY = Math.round(Math.random() * 68);
      if (!noPos || Math.hypot(nextX - noPos.x, nextY - noPos.y) > 55) {
        break;
      }
    }

    setNoPos({ x: nextX, y: nextY });
    setNoScale((prev) => Math.max(0.66, Number((prev - 0.06).toFixed(2))));
    setDodgeCount((prev) => prev + 1);
  };

  const handleConfirm = () => {
    if (accepted) return;
    setAccepted(true);
    audioManager.playHeart();
    window.setTimeout(() => {
      onConfirm();
    }, 520);
  };

  const teaseMessage =
    dodgeCount > 0 ? DODGE_MESSAGES[(dodgeCount - 1) % DODGE_MESSAGES.length] : null;

  return (
    <section className="animate-scene-in flex flex-1 flex-col items-center justify-center px-4 py-8">
      <div className="mb-4 flex items-center gap-3">
        <PixelStar className="h-5 w-5 animate-twinkle" color="#FFE082" />
        <PixelHeart className="h-6 w-6 animate-float-slow" color="#F48FB1" />
        <PixelStar className="h-5 w-5 animate-twinkle" color="#C5B3FF" />
      </div>

      <div className="pixel-panel relative w-full bg-cream p-5 text-center">
        {accepted && (
          <div className="pointer-events-none absolute inset-x-0 -top-4 flex justify-center gap-3">
            <span className="animate-float-up font-pixel text-[11px] text-rose-deep">
              +1 ♥
            </span>
            <span
              className="animate-float-up font-pixel text-[11px] text-rose-deep"
              style={{ animationDelay: '100ms' }}
            >
              Selamat Datang!
            </span>
          </div>
        )}

        <div className="mx-auto mb-3 inline-flex items-center gap-2 bg-butter px-3 py-1.5 text-[10px] text-ink pixel-badge">
          <PixelLock className="h-4 w-4" />
          <span>SISTEM KEAMANAN FAIRUZ</span>
        </div>

        <h1 className="mt-2 font-pixel text-[18px] leading-snug text-ink">
          Verifikasi Player
        </h1>

        <p className="mt-3 font-body text-[15px] leading-relaxed text-ink">
          Halo! Sebelum masuk ke dunia ini, sistem mau konfirmasi dulu...
          Apakah kamu Hadiya Zalfa Amanda, pacarnya Fairuz?
        </p>

        {teaseMessage && (
          <div className="mt-4 rounded-lg border-2 border-dashed border-rose-deep bg-blush/55 px-3 py-2 font-body text-[13px] font-medium text-ink">
            {teaseMessage}
          </div>
        )}

        <div
          ref={arenaRef}
          className="relative mt-6 flex min-h-[155px] flex-col items-center justify-start gap-4 overflow-visible pt-1"
        >
          <button
            type="button"
            onClick={handleConfirm}
            disabled={accepted}
            className={`pixel-btn w-full max-w-[260px] bg-rose px-5 py-3.5 text-[13px] text-ink hover:bg-[#ec7ea3] ${
              accepted ? 'scale-[0.98] bg-mint' : ''
            }`}
          >
            {accepted ? 'Membuka Dunia Zalfa...' : 'Iya, Aku Zalfa!'}
          </button>

          <button
            type="button"
            onMouseEnter={dodgeButton}
            onTouchStart={dodgeButton}
            onClick={dodgeButton}
            style={{
              transform: noPos
                ? `translate(${noPos.x}px, ${noPos.y}px) scale(${noScale})`
                : `scale(${noScale})`,
              transition: 'transform 190ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
            className="pixel-btn relative z-10 bg-lavender px-4 py-2.5 text-[11px] text-ink"
          >
            Bukan / Tolak
          </button>
        </div>

        <p className="mt-2 font-body text-[12px] text-ink-muted">
          Tip: nyalakan volume HP biar lagunya makin berasa ya
        </p>
      </div>
    </section>
  );
};
