import React, { useState } from 'react';
import { Check, Sparkles, TrendingUp, ZoomIn } from 'lucide-react';
import { PacedButton, PixelDialogBox } from '../components/SlowPaceUI';
import { BOOTCAMP_PHOTO, PhotoItem } from '../data/storyData';
import { audioManager } from '../utils/audioManager';

interface Scene4BootcampProps {
  onNextScene: () => void;
  onOpenLightbox: (photos: PhotoItem[], index: number) => void;
}

const TRAINING_STEPS = [
  { id: 0, label: 'Daftar & Ikut Kelas Bootcamp', exp: '+125 EXP' },
  { id: 1, label: 'Latihan Skill Baru Walau Lagi Sedih', exp: '+125 EXP' },
  { id: 2, label: 'Bangkit & Percaya Diri Lagi', exp: '+125 EXP' },
];

export const Scene4Bootcamp: React.FC<Scene4BootcampProps> = ({
  onNextScene,
  onOpenLightbox,
}) => {
  const [completed, setCompleted] = useState<number[]>([]);
  const [busyStep, setBusyStep] = useState(false);
  const [lastPopup, setLastPopup] = useState<string | null>(null);
  const [upgraded, setUpgraded] = useState(false);

  const currentExp = 125 + completed.length * 125;
  const barPercent = Math.min(100, Math.round((currentExp / 500) * 100));

  const doTraining = (stepId: number) => {
    if (completed.includes(stepId) || busyStep) return;
    if (stepId !== completed.length) return;

    const nextCount = completed.length + 1;
    audioManager.playExpUp(nextCount);
    setBusyStep(true);
    setLastPopup(`+${125} EXP`);
    setCompleted((prev) => [...prev, stepId]);

    window.setTimeout(() => {
      setLastPopup(null);
      setBusyStep(false);
      if (nextCount === TRAINING_STEPS.length) {
        audioManager.playUnlock();
        window.setTimeout(() => {
          setUpgraded(true);
        }, 650);
      }
    }, 850);
  };

  return (
    <section className="animate-slow-bloom flex flex-1 flex-col justify-center px-4 py-5">
      <div className="pixel-panel w-full bg-cream p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="bg-lavender px-2.5 py-1 text-[10px] text-ink pixel-badge">
            CHAPTER 3 · RESILIENCE
          </span>
          <span className="font-pixel text-[10px] text-ink-muted">
            {upgraded ? '500 / 500 EXP' : `${currentExp} / 500 EXP`}
          </span>
        </div>

        <h1 className="mt-3 font-pixel text-[16px] leading-snug text-ink">
          Fase Sedih &amp; Bangkit Upgrade Value
        </h1>

        <p className="mt-2 font-body text-[13px] leading-relaxed text-ink-muted">
          Pelan pelan kamu kembali menata langkah, walau hari hari setelah lulus
          ternyata belum langsung mudah.
        </p>

        <div className="mt-3">
          <PixelDialogBox
            speaker="PROSES HEBATMU"
            pages={[
              'Setelah lulus kuliah, ada hari hari berat waktu kamu menerima penolakan dari Maganghub Batch 2 dan Maganghub Batch 3A.',
              'Wajar banget kalau sempat sedih dan nangis. Tapi lihat tiga langkah hebat yang kamu pilih waktu lagi jatuh kemarin...',
            ]}
            resetKey="scene4-dialog"
            speedMs={32}
          />
        </div>

        {/* Interactive EXP Bar */}
        <div className="relative mt-4">
          {lastPopup && (
            <span className="animate-float-up pointer-events-none absolute -top-5 right-2 z-20 rounded-full border-2 border-ink bg-butter px-2 py-0.5 font-pixel text-[9px] text-ink">
              {lastPopup}
            </span>
          )}
          <div className="mb-1 flex items-center justify-between font-pixel text-[10px] text-rose-deep">
            <span className="inline-flex items-center gap-1">
              {upgraded ? (
                <>
                  <TrendingUp className="h-3.5 w-3.5" />
                  VALUE LEVEL UP!
                </>
              ) : (
                <span>VALUE &amp; SKILL BAR</span>
              )}
            </span>
            <span>{barPercent}%</span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded border-2 border-ink bg-stage">
            <div
              className={`h-full transition-all duration-[800ms] ease-out ${
                upgraded ? 'gold-shimmer' : 'bg-[#B9A7F8]'
              }`}
              style={{ width: `${barPercent}%` }}
            />
          </div>
        </div>

        {!upgraded ? (
          <div className="mt-4 space-y-2.5">
            <p className="font-body text-[12px] text-ink-muted">
              Tap ketiga langkah di bawah satu per satu untuk mengisi EXP:
            </p>
            {TRAINING_STEPS.map((step, idx) => {
              const isDone = completed.includes(step.id);
              const isCurrent = idx === completed.length && !busyStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={!isCurrent}
                  onClick={() => doTraining(step.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg border-2 px-3 py-2.5 text-left transition-all duration-300 ${
                    isDone
                      ? 'border-ink bg-mint/70 text-ink'
                      : isCurrent
                      ? 'pixel-btn bg-butter text-ink hover:bg-[#fae69d]'
                      : 'cursor-not-allowed border-ink/25 bg-stage text-ink-muted opacity-65'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-body text-[12.5px] font-medium">
                    {isDone ? (
                      <Check className="h-4 w-4 text-ink" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-rose-deep" />
                    )}
                    <span>{step.label}</span>
                  </span>
                  <span className="flex-shrink-0 font-pixel text-[9px]">
                    {isDone ? 'SELESAI' : step.exp}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="animate-slow-bloom mt-4">
            <div className="pixel-photo-frame">
              <button
                type="button"
                onClick={() => onOpenLightbox([BOOTCAMP_PHOTO], 0)}
                aria-label="Perbesar foto bootcamp"
                className="relative flex max-h-[300px] w-full items-center justify-center overflow-hidden rounded bg-stage"
              >
                <img
                  src={BOOTCAMP_PHOTO.src}
                  alt={BOOTCAMP_PHOTO.alt}
                  className="max-h-[300px] w-full object-contain"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-cream/95 px-2 py-0.5 font-body text-[10px] font-medium text-ink">
                  <ZoomIn className="h-3 w-3" />
                  Zoom
                </span>
              </button>
              <p className="mt-2 text-center font-body text-[12px] text-ink-muted">
                {BOOTCAMP_PHOTO.caption}
              </p>
            </div>

            <p className="mt-3 font-body text-[14px] leading-relaxed text-ink">
              Alih alih menyerah, waktu lagi sedih pun kamu justru ikut bootcamp
              buat upgrade skill dan value diri kamu sendiri. Hal itu yang bikin
              aku selalu kagum dan makin bangga punya pacar sekuat kamu.
            </p>

            <PacedButton
              resetKey="upgraded"
              delayMs={6200}
              waitLabel="Meresapi perjuangan hebatmu..."
              onClick={() => {
                audioManager.playVictory();
                onNextScene();
              }}
              className="mt-4 w-full text-[12px]"
            >
              Lihat Hasil Perjuanganmu
            </PacedButton>
          </div>
        )}
      </div>
    </section>
  );
};
