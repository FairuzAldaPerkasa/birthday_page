import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, ZoomIn } from 'lucide-react';
import { PixelGoldenScroll, PixelStar } from '../components/PixelSprites';
import { PacedButton, SoftRevealText } from '../components/SlowPaceUI';
import { MANDIRI_PHOTO, PhotoItem } from '../data/storyData';
import { audioManager } from '../utils/audioManager';

interface Scene5ComebackProps {
  onNextScene: () => void;
  onOpenLightbox: (photos: PhotoItem[], index: number) => void;
}

export const Scene5Comeback: React.FC<Scene5ComebackProps> = ({
  onNextScene,
  onOpenLightbox,
}) => {
  const [sealed, setSealed] = useState(true);

  const handleUnseal = () => {
    audioManager.playVictory();
    setSealed(false);

    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.35 },
      colors: ['#F48FB1', '#FFE082', '#E4DCFF', '#CFF2DF', '#FFFDF9'],
      scalar: 0.95,
      disableForReducedMotion: true,
    });
  };

  if (sealed) {
    return (
      <section className="animate-slow-bloom flex flex-1 flex-col justify-center px-4 py-6">
        <div className="pixel-panel w-full bg-cream p-6 text-center">
          <span className="bg-butter px-3 py-1 text-[10px] text-ink pixel-badge">
            SURAT PENGUMUMAN
          </span>

          <h1 className="mt-4 font-pixel text-[16px] leading-snug text-ink">
            Kabar Besar Tiba!
          </h1>

          <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-muted">
            Ada satu gulungan pengumuman emas buat kamu setelah semua doa dan
            perjuangan kemarin...
          </p>

          <div className="my-6 flex justify-center">
            <div className="animate-float-slow rounded-xl border-2 border-dashed border-rose-deep bg-butter/40 p-4">
              <PixelGoldenScroll className="h-24 w-28" />
            </div>
          </div>

          <p className="mb-3 font-pixel text-[10px] text-rose-deep">
            MAGANGHUB MANDIRI BATCH 3B
          </p>

          <PacedButton
            variant="butter"
            delayMs={5000}
            waitLabel="Menunggu detik pengumuman..."
            onClick={handleUnseal}
            className="w-full text-[12px]"
          >
            Buka Segel Pengumuman
          </PacedButton>
        </div>
      </section>
    );
  }

  return (
    <section className="animate-slow-bloom flex flex-1 flex-col justify-center px-4 py-5">
      <div className="pixel-panel relative w-full bg-cream p-5 text-center">
        <div className="pointer-events-none absolute -top-3 left-4 animate-twinkle">
          <PixelStar className="h-5 w-5" color="#FFE082" />
        </div>
        <div
          className="pointer-events-none absolute -top-3 right-4 animate-twinkle"
          style={{ animationDelay: '0.4s' }}
        >
          <PixelStar className="h-5 w-5" color="#F48FB1" />
        </div>

        <div className="gold-shimmer mx-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] text-ink pixel-badge">
          <Award className="h-4 w-4" />
          <span>ACHIEVEMENT UNLOCKED</span>
        </div>

        <h1 className="mt-3 font-pixel text-[17px] leading-snug text-ink">
          The Sweet Comeback!
        </h1>

        <p className="mt-1 font-body text-[14px] font-medium text-rose-deep">
          Keterima Maganghub Mandiri Batch 3B
        </p>

        <div className="mt-4 pixel-photo-frame animate-slow-bloom">
          <button
            type="button"
            onClick={() => onOpenLightbox([MANDIRI_PHOTO], 0)}
            aria-label="Perbesar foto keterima Maganghub Mandiri"
            className="relative flex max-h-[340px] w-full items-center justify-center overflow-hidden rounded bg-stage"
          >
            <img
              src={MANDIRI_PHOTO.src}
              alt={MANDIRI_PHOTO.alt}
              className="max-h-[340px] w-full object-contain"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-cream/95 px-2 py-0.5 font-body text-[10px] font-medium text-ink">
              <ZoomIn className="h-3 w-3" />
              Zoom
            </span>
          </button>
          <p className="mt-2 font-body text-[12px] text-ink-muted">
            {MANDIRI_PHOTO.caption}
          </p>
        </div>

        <SoftRevealText
          text="Semua air mata, doa panjang, kesabaran, dan kerja keras ikut bootcamp akhirnya terbayar tuntas! Kamu berhasil lolos ke Maganghub Mandiri Batch 3B dan bersinar secerah senyummu di foto ini."
          speedMs={34}
          startDelayMs={500}
          resetKey="scene5-comeback"
          className="mt-4 font-body text-[14px] leading-relaxed text-ink"
        />

        <PacedButton
          delayMs={7500}
          waitLabel="Merayakan kemenanganmu bersama lagu ini..."
          onClick={() => {
            audioManager.playClick();
            onNextScene();
          }}
          className="mt-5 w-full text-[12px]"
        >
          Buka Hadiah Terakhir Level 23
        </PacedButton>
      </div>
    </section>
  );
};
