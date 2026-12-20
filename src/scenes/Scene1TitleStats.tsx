import React, { useEffect, useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { PixelHeart, PixelKeepsakeIcon, PixelStar } from '../components/PixelSprites';
import { PacedButton } from '../components/SlowPaceUI';
import { CHARACTER_STATS } from '../data/storyData';
import { audioManager } from '../utils/audioManager';
import { mediaUrl } from '../utils/mediaUrl';

interface Scene1TitleStatsProps {
  onStartAdventure: () => void;
}

const PAT_REACTIONS = [
  'Hehe gemes banget pacar siapa ini',
  'Pipi chubby level maksimal!',
  'Cantiknya Fairuz setiap hari',
  '+100 Sayang langsung masuk!',
];

const EQUIP_ITEMS = [
  {
    id: 'ribbon' as const,
    slot: 'HIJAB',
    name: 'Hijab Hitam Manis',
    lore: 'Item andalan yang bikin Zalfa selalu terlihat anggun dan menenangkan.',
  },
  {
    id: 'toga' as const,
    slot: 'TITLE',
    name: 'Pin Sarjana Teknik UI',
    lore: 'Bukti lulus Teknik Industri UI dengan penuh perjuangan hebat.',
  },
  {
    id: 'star' as const,
    slot: 'AURA',
    name: 'Aura Cutie & Attractive',
    lore: 'Efek pasif: otomatis bikin Fairuz senyum terus setiap kali lihat.',
  },
];

export const Scene1TitleStats: React.FC<Scene1TitleStatsProps> = ({
  onStartAdventure,
}) => {
  const [showStats, setShowStats] = useState(false);
  const [showRealPhoto, setShowRealPhoto] = useState(false);
  const [barsFilled, setBarsFilled] = useState(false);
  const [patCount, setPatCount] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState<
    Array<{ id: number; left: string }>
  >([]);
  const [selectedEquipIdx, setSelectedEquipIdx] = useState<number>(0);

  useEffect(() => {
    if (!showStats) {
      setBarsFilled(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setBarsFilled(true);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [showStats]);

  const handlePressStart = () => {
    audioManager.playUnlock();
    setShowStats(true);
  };

  const handlePatAvatar = () => {
    audioManager.playHeart();
    const id = Date.now() + Math.random();
    const lefts = ['22%', '44%', '66%'];
    const left = lefts[patCount % lefts.length];
    setPatCount((prev) => prev + 1);
    setFloatingHearts((prev) => [...prev.slice(-4), { id, left }]);
    window.setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1300);
  };

  if (!showStats) {
    return (
      <section className="animate-scene-in flex flex-1 flex-col items-center justify-center px-4 py-6">
        <div className="pixel-panel w-full overflow-hidden bg-cream">
          <div className="relative h-56 w-full overflow-hidden border-b-[3px] border-ink bg-blush">
            <img
              src={mediaUrl('pixel/title-sky.jpg')}
              alt="Langit pixel pastel untuk layar judul petualangan ulang tahun Zalfa"
              className="pixel-art h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream/35 via-transparent to-transparent" />
            <div className="absolute left-3 top-3 animate-twinkle">
              <PixelStar className="h-5 w-5" color="#FFE082" />
            </div>
            <div className="absolute right-4 top-5 animate-float-slow">
              <PixelHeart className="h-6 w-6" color="#F48FB1" />
            </div>
          </div>

          <div className="px-5 py-6 text-center">
            <div className="inline-flex items-center gap-1.5 bg-butter px-3 py-1 text-[10px] text-ink pixel-badge">
              <span>BIRTHDAY EDITION · 23 TAHUN</span>
            </div>

            <h1 className="mt-4 font-pixel-title text-[20px] leading-[1.45] text-ink">
              ZALFA&apos;S ADVENTURE
            </h1>

            <p className="mt-3 font-body text-[14px] leading-relaxed text-ink-muted">
              Rekap perjalanan Level 22 menuju Level 23 untuk pacarku tersayang,
              Hadiya Zalfa Amanda, S.T.
            </p>

            <PacedButton
              delayMs={4200}
              waitLabel="Mendengarkan intro lagu sebentar..."
              onClick={handlePressStart}
              className="animate-pulse-soft mt-6 w-full px-6 py-3.5 text-[14px]"
            >
              PRESS START
            </PacedButton>

            <p className="mt-3 font-body text-[12px] text-ink-muted">
              Dibuat khusus dengan penuh cinta oleh Fairuz
            </p>
          </div>
        </div>
      </section>
    );
  }

  const activeEquip = EQUIP_ITEMS[selectedEquipIdx];

  return (
    <section className="animate-slow-bloom flex flex-1 flex-col justify-center px-4 py-5">
      <div className="pixel-panel w-full bg-cream p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="bg-mint px-2.5 py-1 text-[10px] text-ink pixel-badge">
            CHARACTER CARD
          </span>
          <span className="bg-butter px-2.5 py-1 text-[10px] text-ink pixel-badge">
            LVL 23
          </span>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative">
            <button
              type="button"
              onClick={handlePatAvatar}
              aria-label="Tap avatar Zalfa untuk memberi sayang"
              className="relative h-48 w-48 overflow-hidden rounded-xl border-[3px] border-ink bg-[#FFFDF9] shadow-[0_4px_0_#D9B8C4] transition-transform active:scale-95"
            >
              <img
                src={
                  showRealPhoto
                    ? mediaUrl('photos/zalfa-solo.jpg')
                    : mediaUrl('pixel/zalfa-avatar.jpg')
                }
                alt={
                  showRealPhoto
                    ? 'Foto asli Hadiya Zalfa Amanda'
                    : 'Avatar pixel art Hadiya Zalfa Amanda'
                }
                className={`h-full w-full ${
                  showRealPhoto
                    ? 'object-cover object-top'
                    : 'pixel-art object-cover'
                }`}
              />
            </button>

            {floatingHearts.map((h) => (
              <span
                key={h.id}
                aria-hidden="true"
                className="animate-float-up pointer-events-none absolute top-2 inline-flex items-center gap-0.5 rounded-full border border-ink bg-cream/95 px-1.5 py-0.5 font-pixel text-[9px] text-rose-deep"
                style={{ left: h.left }}
              >
                +100 ♥
              </span>
            ))}
          </div>

          <p className="mt-2 font-body text-[11px] text-ink-muted">
            {patCount > 0
              ? PAT_REACTIONS[(patCount - 1) % PAT_REACTIONS.length]
              : 'Tap gambarnya buat kasih headpat ya'}
          </p>

          <button
            type="button"
            onClick={() => {
              audioManager.playClick();
              setShowRealPhoto((prev) => !prev);
            }}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-lavender/70 px-3 py-1 font-body text-[12px] font-medium text-ink shadow-[0_2px_0_#4A3440] active:translate-y-[1px]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {showRealPhoto ? 'Lihat Versi Pixel' : 'Lihat Foto Asli'}
          </button>

          <h2 className="mt-3 text-center font-pixel text-[15px] leading-snug text-ink">
            Hadiya Zalfa Amanda, S.T.
          </h2>
          <p className="mt-0.5 font-body text-[13px] text-ink-muted">
            Title: Pacarku Tersayang
          </p>
        </div>

        {/* Interactive Equipment Slots */}
        <div className="mt-3 rounded-lg border-2 border-ink bg-stage p-2.5">
          <div className="mb-2 font-pixel text-[9px] text-ink-muted">
            EQUIPMENT SLOTS
          </div>
          <div className="grid grid-cols-3 gap-2">
            {EQUIP_ITEMS.map((item, idx) => {
              const active = idx === selectedEquipIdx;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    audioManager.playHeart();
                    setSelectedEquipIdx(idx);
                  }}
                  className={`flex flex-col items-center gap-1 rounded-lg border-2 p-2 transition-all active:translate-y-[1px] ${
                    active
                      ? 'border-ink bg-butter shadow-[0_2px_0_#4A3440]'
                      : 'border-ink/35 bg-cream hover:bg-blush/35'
                  }`}
                >
                  <PixelKeepsakeIcon id={item.id} unlocked className="h-5 w-5" />
                  <span className="font-pixel text-[8px] text-ink">
                    {item.slot}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-2 rounded border border-dashed border-ink/30 bg-cream px-2.5 py-1.5 font-body text-[11.5px] leading-snug text-ink">
            <span className="font-pixel text-[9px] text-rose-deep">
              {activeEquip.name}:{' '}
            </span>
            {activeEquip.lore}
          </div>
        </div>

        {/* Animated Stats */}
        <div className="mt-3 space-y-2 rounded-lg border-2 border-ink bg-stage p-3">
          <div className="mb-1 flex items-center gap-1.5 font-pixel text-[10px] text-ink-muted">
            <Sparkles className="h-3.5 w-3.5 text-rose-deep" />
            <span>PLAYER STATS</span>
          </div>

          {CHARACTER_STATS.map((stat, idx) => (
            <div key={stat.label}>
              <div className="mb-1 flex items-center justify-between text-[12px]">
                <span className="font-body font-medium text-ink">{stat.label}</span>
                <span className="font-pixel text-[10px] text-rose-deep">
                  {stat.value}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded border-2 border-ink bg-cream">
                <div
                  className={`h-full transition-all duration-[1100ms] ease-out ${
                    stat.shimmer ? 'gold-shimmer' : ''
                  }`}
                  style={{
                    width: barsFilled ? stat.width : '0%',
                    transitionDelay: `${idx * 500}ms`,
                    backgroundColor: stat.shimmer ? undefined : stat.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <PacedButton
          delayMs={5500}
          waitLabel="Menikmati kartu karakter Zalfa..."
          onClick={() => {
            audioManager.playClick();
            onStartAdventure();
          }}
          className="mt-4 w-full text-[12px]"
        >
          Mulai Recap Petualangan
        </PacedButton>
      </div>
    </section>
  );
};
