import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, ZoomIn } from 'lucide-react';
import { PixelMapIcon, PixelMiniZalfa, PixelStar } from '../components/PixelSprites';
import { PacedButton, PixelDialogBox } from '../components/SlowPaceUI';
import {
  JAPAN_PHOTOS,
  PhotoItem,
  SASA_PHOTOS,
  UI_PHOTOS,
} from '../data/storyData';
import { audioManager } from '../utils/audioManager';

interface Scene2Chapter1Props {
  onNextScene: () => void;
  onOpenLightbox: (photos: PhotoItem[], index: number) => void;
}

interface QuestBlock {
  id: 'sasa' | 'ui' | 'japan';
  tabLabel: string;
  mapIcon: 'factory' | 'campus' | 'torii';
  mapLeft: string;
  badge: string;
  badgeBg: string;
  title: string;
  dialogPages: string[];
  photos: PhotoItem[];
}

const QUESTS: QuestBlock[] = [
  {
    id: 'sasa',
    tabLabel: 'Sasa Inti',
    mapIcon: 'factory',
    mapLeft: '16%',
    badge: 'QUEST 01 CLEARED',
    badgeBg: 'bg-mint',
    title: 'Selesai Magang di PT Sasa Inti',
    dialogPages: [
      'Satu pencapaian besar pertama berhasil kamu selesaikan dengan sangat keren tahun ini.',
      'Mulai dari momen seru di Studio Kreasi Sasa pakai apron merah sampai tampil lucu pakai helm safety putih di lokasi kerja.',
    ],
    photos: SASA_PHOTOS,
  },
  {
    id: 'ui',
    tabLabel: 'Lulus UI',
    mapIcon: 'campus',
    mapLeft: '50%',
    badge: 'MAIN QUEST CLEARED · S.T.',
    badgeBg: 'bg-butter',
    title: 'Resmi Lulus Teknik Industri UI',
    dialogPages: [
      'Main boss paling berat akhirnya kalah juga! Selamat atas gelar barunya, Hadiya Zalfa Amanda, S.T.',
      'Bangga banget lihat kamu berdiri senyum lega di Balairung dan dinding bata merah Teknik Industri UI dengan buket bunga cantik.',
    ],
    photos: UI_PHOTOS,
  },
  {
    id: 'japan',
    tabLabel: 'Jepang',
    mapIcon: 'torii',
    mapLeft: '84%',
    badge: 'NEW MAP UNLOCKED · KYOTO',
    badgeBg: 'bg-blush',
    title: 'Jalan Jalan ke Jepang',
    dialogPages: [
      'Hadiah paling pantas setelah semua kerja keras kuliah selesai. Akhirnya kamu bisa liburan dan bernapas lega di Jepang!',
      'Cantik banget pakai kimono bunga dan hijab maroon di Kyoto sambil menikmati matcha hangat serta suasana kuil merah.',
    ],
    photos: JAPAN_PHOTOS,
  },
];

export const Scene2Chapter1: React.FC<Scene2Chapter1Props> = ({
  onNextScene,
  onOpenLightbox,
}) => {
  const [questIdx, setQuestIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [seenPhotos, setSeenPhotos] = useState<Record<string, number[]>>({
    sasa: [0],
    ui: [0],
    japan: [0],
  });

  const activeQuest = QUESTS[questIdx];
  const activePhoto = activeQuest.photos[photoIdx] ?? activeQuest.photos[0];
  const seenForQuest = seenPhotos[activeQuest.id] ?? [0];
  const allSeen = seenForQuest.length >= activeQuest.photos.length;

  useEffect(() => {
    setSeenPhotos((prev) => {
      const list = prev[activeQuest.id] ?? [];
      if (list.includes(photoIdx)) return prev;
      return {
        ...prev,
        [activeQuest.id]: [...list, photoIdx],
      };
    });
  }, [activeQuest.id, photoIdx]);

  const selectQuest = (idx: number) => {
    audioManager.playUnlock();
    setQuestIdx(idx);
    setPhotoIdx(0);
  };

  const handleNextStep = () => {
    if (questIdx < QUESTS.length - 1) {
      selectQuest(questIdx + 1);
    } else {
      audioManager.playClick();
      onNextScene();
    }
  };

  return (
    <section className="animate-scene-in flex flex-1 flex-col gap-3 px-4 py-4">
      {/* Interactive Pixel World Map */}
      <div className="pixel-panel-soft bg-cream px-3 py-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-pixel text-[9px] text-rose-deep">
              WORLD MAP · CHAPTER 1
            </div>
            <h1 className="mt-0.5 font-pixel text-[14px] text-ink">
              Pesta Kemenangan &amp; Map Jepang
            </h1>
          </div>
          <PixelStar className="h-4 w-4 animate-twinkle" color="#FFE082" />
        </div>

        <div className="relative mt-3 h-24 w-full overflow-hidden rounded-lg border-2 border-ink bg-gradient-to-b from-[#d6eeff]/60 via-[#fff8fa] to-[#cff2df]/75">
          {/* Stepping stone path */}
          <div className="absolute left-[18%] right-[18%] top-[58%] border-t-[3px] border-dashed border-ink/35" />

          {/* Walking Mini-Zalfa Sprite */}
          <div
            className="pointer-events-none absolute top-[18%] z-20 -translate-x-1/2 transition-all duration-[1400ms] ease-in-out"
            style={{ left: activeQuest.mapLeft }}
          >
            <PixelMiniZalfa className="animate-mini-walk h-11 w-9" />
          </div>

          {/* 3 Clickable Landmarks */}
          <div className="absolute inset-x-0 bottom-1.5 z-10 grid grid-cols-3 text-center">
            {QUESTS.map((q, idx) => {
              const active = idx === questIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => selectQuest(idx)}
                  className="group flex flex-col items-center justify-end gap-0.5"
                >
                  <span
                    className={`rounded-md border-2 p-1 transition-all duration-500 ${
                      active
                        ? 'scale-105 border-ink bg-butter shadow-[0_2px_0_#4A3440]'
                        : 'border-ink/40 bg-cream/90 opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    <PixelMapIcon type={q.mapIcon} className="h-5 w-5" />
                  </span>
                  <span
                    className={`font-pixel text-[8.5px] ${
                      active ? 'text-rose-deep' : 'text-ink-muted'
                    }`}
                  >
                    {idx + 1}. {q.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Quest Card */}
      <div
        key={activeQuest.id}
        className="animate-slow-bloom pixel-panel bg-cream p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`px-2.5 py-1 text-[10px] text-ink pixel-badge ${activeQuest.badgeBg}`}
          >
            {activeQuest.badge}
          </span>

          <span
            className={`rounded-full border px-2 py-0.5 font-pixel text-[9px] ${
              allSeen
                ? 'border-ink bg-butter text-ink'
                : 'border-ink/30 bg-stage text-ink-muted'
            }`}
          >
            {allSeen
              ? 'SEMUA FOTO TERLIHAT ★'
              : `FOTO ${seenForQuest.length}/${activeQuest.photos.length}`}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <h2 className="font-pixel text-[14.5px] leading-snug text-ink">
            {activeQuest.title}
          </h2>
          {activeQuest.id === 'japan' && (
            <span className="inline-flex flex-shrink-0 items-center gap-0.5 font-body text-[11px] font-medium text-ink-muted">
              <MapPin className="h-3 w-3 text-rose-deep" />
              Kyoto
            </span>
          )}
        </div>

        <div className="mt-3 pixel-photo-frame">
          <button
            type="button"
            onClick={() => onOpenLightbox(activeQuest.photos, photoIdx)}
            aria-label="Perbesar foto"
            className="group relative flex max-h-[330px] w-full items-center justify-center overflow-hidden rounded bg-stage"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[330px] w-full object-contain transition-opacity duration-500"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-cream/95 px-2 py-0.5 font-body text-[10px] font-medium text-ink">
              <ZoomIn className="h-3 w-3" />
              Zoom
            </span>
          </button>

          <p className="mt-2 text-center font-body text-[12px] leading-relaxed text-ink-muted">
            {activePhoto.caption}
          </p>

          {activeQuest.photos.length > 1 && (
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  audioManager.playClick();
                  setPhotoIdx(
                    (photoIdx - 1 + activeQuest.photos.length) %
                      activeQuest.photos.length
                  );
                }}
                aria-label="Foto sebelumnya"
                className="flex h-8 w-8 items-center justify-center rounded border-2 border-ink bg-lavender text-ink active:translate-y-[1px]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <span className="font-pixel text-[10px] text-ink-muted">
                {photoIdx + 1} / {activeQuest.photos.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  audioManager.playClick();
                  setPhotoIdx((photoIdx + 1) % activeQuest.photos.length);
                }}
                aria-label="Foto berikutnya"
                className="flex h-8 w-8 items-center justify-center rounded border-2 border-ink bg-lavender text-ink active:translate-y-[1px]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {activeQuest.photos.length > 2 && (
          <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
            {activeQuest.photos.map((p, idx) => (
              <button
                key={p.src}
                type="button"
                onClick={() => {
                  audioManager.playClick();
                  setPhotoIdx(idx);
                }}
                aria-label={`Pilih foto ${idx + 1}`}
                className={`relative h-14 w-14 flex-shrink-0 overflow-hidden rounded border-2 transition-all ${
                  idx === photoIdx
                    ? 'border-rose-deep ring-2 ring-blush'
                    : 'border-ink/40 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}

        <div className="mt-3">
          <PixelDialogBox
            speaker="CATATAN FAIRUZ"
            pages={activeQuest.dialogPages}
            resetKey={activeQuest.id}
            speedMs={32}
          />
        </div>

        {questIdx === QUESTS.length - 1 && (
          <p
            className="animate-gentle-line mt-3 rounded-lg border border-dashed border-ink/25 bg-lavender/35 px-3 py-2 text-center font-body text-[12px] not-italic leading-relaxed text-ink-muted"
            style={{ animationDelay: '3200ms' }}
          >
            Setelah hari hari cerah di Kyoto, ada satu ruang tenang yang ingin
            kita singgahi sebentar...
          </p>
        )}

        <PacedButton
          resetKey={questIdx}
          delayMs={questIdx === 2 ? 6400 : 5200}
          waitLabel="Menikmati kenangan & lagu..."
          onClick={handleNextStep}
          className="mt-4 w-full py-3 text-[12px]"
        >
          {questIdx < QUESTS.length - 1
            ? `Lanjut ke Quest ${questIdx + 2}`
            : 'Melangkah Pelan ke Chapter Berikutnya'}
        </PacedButton>
      </div>
    </section>
  );
};
