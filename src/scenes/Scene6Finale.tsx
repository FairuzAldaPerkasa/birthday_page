import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Camera, Heart, RotateCcw, ZoomIn } from 'lucide-react';
import {
  PixelBirthdayCake,
  PixelHeart,
  PixelStar,
  PixelTreasureChest,
} from '../components/PixelSprites';
import { PacedButton } from '../components/SlowPaceUI';
import {
  BIRTHDAY_LETTER_PARAGRAPHS,
  COUPLE_PHOTOS,
  PhotoItem,
} from '../data/storyData';
import { audioManager } from '../utils/audioManager';
import { mediaUrl } from '../utils/mediaUrl';

interface Scene6FinaleProps {
  onReplay: () => void;
  onOpenLightbox: (photos: PhotoItem[], index: number) => void;
}

export const Scene6Finale: React.FC<Scene6FinaleProps> = ({
  onReplay,
  onOpenLightbox,
}) => {
  const [chestTaps, setChestTaps] = useState(0);
  const [wiggling, setWiggling] = useState(false);
  const [chestOpen, setChestOpen] = useState(false);
  const [wishReady, setWishReady] = useState(false);
  const [candle2Lit, setCandle2Lit] = useState(true);
  const [candle3Lit, setCandle3Lit] = useState(true);
  const [letterUnlocked, setLetterUnlocked] = useState(false);
  const [lovedPhotos, setLovedPhotos] = useState<number[]>([]);

  const bothOut = !candle2Lit && !candle3Lit;

  useEffect(() => {
    if (!chestOpen) {
      setWishReady(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setWishReady(true);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [chestOpen]);

  useEffect(() => {
    if (!bothOut || letterUnlocked) return;

    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.42 },
      colors: ['#F48FB1', '#FFE082', '#E4DCFF', '#CFF2DF', '#FFF0B8'],
      disableForReducedMotion: true,
    });

    const sideTimer = window.setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.55 },
        colors: ['#FFD6E0', '#FFE082', '#D6EEFF'],
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.55 },
        colors: ['#FFD6E0', '#FFE082', '#E4DCFF'],
        disableForReducedMotion: true,
      });
    }, 380);

    const revealTimer = window.setTimeout(() => {
      setLetterUnlocked(true);
    }, 2200);

    return () => {
      window.clearTimeout(sideTimer);
      window.clearTimeout(revealTimer);
    };
  }, [bothOut, letterUnlocked]);

  const handleTapChest = () => {
    if (chestOpen || wiggling) return;
    const nextTap = chestTaps + 1;
    setChestTaps(nextTap);
    setWiggling(true);

    if (nextTap < 3) {
      audioManager.playExpUp(nextTap);
      window.setTimeout(() => setWiggling(false), 440);
      return;
    }

    audioManager.playVictory();
    window.setTimeout(() => {
      setWiggling(false);
      setChestOpen(true);
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.45 },
        colors: ['#FFE082', '#F48FB1', '#FFD6E0', '#E4DCFF'],
        disableForReducedMotion: true,
      });
    }, 450);
  };

  const blowCandle = (digit: 2 | 3) => {
    if (!wishReady) return;
    if (digit === 2 && candle2Lit) {
      audioManager.playBlowCandle();
      setCandle2Lit(false);
    } else if (digit === 3 && candle3Lit) {
      audioManager.playBlowCandle();
      setCandle3Lit(false);
    }
  };

  const handleBlowBoth = () => {
    if (!wishReady || bothOut) return;
    if (candle2Lit) {
      blowCandle(2);
    }
    if (candle3Lit) {
      window.setTimeout(() => {
        audioManager.playBlowCandle();
        setCandle3Lit(false);
      }, candle2Lit ? 480 : 0);
    }
  };

  const toggleLovePhoto = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    audioManager.playHeart();
    setLovedPhotos((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const chestLabel =
    chestTaps === 0
      ? 'Ketuk Peti Hadiah (0/3)'
      : chestTaps === 1
      ? 'Ketuk Lagi (1/3)'
      : chestTaps === 2
      ? 'Satu Ketukan Lagi! (2/3)'
      : 'Membuka Peti...';

  return (
    <section className="animate-slow-bloom flex flex-1 flex-col gap-4 px-4 py-5 pb-10">
      {/* Stage 1: 3-Tap Treasure Chest & Cake 23 */}
      <div className="pixel-panel bg-cream p-5 text-center">
        <span className="bg-butter px-2.5 py-1 text-[10px] text-ink pixel-badge">
          FINAL STAGE · LEVEL 23
        </span>

        {!chestOpen ? (
          <div className="mt-4 flex flex-col items-center">
            <h1 className="font-pixel text-[16px] leading-snug text-ink">
              Peti Hadiah Rahasia
            </h1>
            <p className="mt-2 font-body text-[14px] text-ink-muted">
              Kamu sudah menamatkan semua chapter tahun ini. Ketuk petinya tiga
              kali pelan pelan untuk membuka kejutan terakhir!
            </p>

            <button
              type="button"
              onClick={handleTapChest}
              aria-label="Ketuk peti hadiah"
              className={`my-5 rounded-xl p-2 transition-transform hover:scale-105 active:scale-95 ${
                wiggling ? 'animate-chest-wiggle' : 'animate-float-slow'
              }`}
            >
              <PixelTreasureChest isOpen={false} className="h-36 w-40" />
            </button>

            <div className="mb-3 flex items-center gap-2">
              {[1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`h-3 w-3 rounded-full border-2 border-ink transition-colors duration-300 ${
                    chestTaps >= dot ? 'bg-rose' : 'bg-stage'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleTapChest}
              disabled={chestTaps >= 3}
              className="pixel-btn w-full max-w-[270px] bg-rose px-5 py-3 text-[12px] text-ink hover:bg-[#ec7ea3]"
            >
              {chestLabel}
            </button>
          </div>
        ) : (
          <div className="animate-slow-bloom mt-3 flex flex-col items-center">
            <div className="mb-2 flex items-center gap-2">
              <PixelStar className="h-4 w-4 animate-twinkle" color="#FFE082" />
              <span className="font-pixel text-[11px] text-rose-deep">
                HAPPY BIRTHDAY ZALFA!
              </span>
              <PixelStar className="h-4 w-4 animate-twinkle" color="#F48FB1" />
            </div>

            <div className="relative h-44 w-44 overflow-hidden rounded-xl border-[3px] border-ink bg-[#FFFDF9] shadow-[0_4px_0_#D9B8C4]">
              <img
                src={mediaUrl('pixel/couple-avatar.jpg')}
                alt="Avatar pixel art Fairuz dan Zalfa tersenyum bersama"
                className="pixel-art h-full w-full object-cover"
              />
            </div>

            <p className="mt-2 font-body text-[12px] text-ink-muted">
              Fairuz &amp; Zalfa versi pixel
            </p>

            {/* Interactive Cake with Individual 2 and 3 Candles */}
            <div className="mt-4 w-full rounded-xl border-2 border-dashed border-rose-deep bg-blush/35 px-3 py-4">
              <div className="relative mx-auto h-44 w-48">
                <PixelBirthdayCake
                  candle2Lit={candle2Lit}
                  candle3Lit={candle3Lit}
                  className="h-44 w-48"
                />

                {wishReady && candle2Lit && (
                  <button
                    type="button"
                    onClick={() => blowCandle(2)}
                    aria-label="Tiup lilin angka 2"
                    className="absolute left-[22%] top-[2%] h-[42%] w-[24%] cursor-pointer rounded-full bg-transparent hover:bg-butter/20"
                  />
                )}

                {wishReady && candle3Lit && (
                  <button
                    type="button"
                    onClick={() => blowCandle(3)}
                    aria-label="Tiup lilin angka 3"
                    className="absolute left-[54%] top-[2%] h-[42%] w-[24%] cursor-pointer rounded-full bg-transparent hover:bg-butter/20"
                  />
                )}
              </div>

              {!bothOut ? (
                <>
                  <p className="mt-1 font-body text-[13px] leading-relaxed text-ink">
                    Pejamkan mata sebentar, make a wish yang paling indah buat
                    umur 23 kamu... lalu tap lilin angka 2 dan 3 satu per satu
                    ya!
                  </p>
                  <PacedButton
                    variant="butter"
                    delayMs={4500}
                    waitLabel="Pejamkan mata & ucapkan doa umur 23 dulu..."
                    onClick={handleBlowBoth}
                    className="mt-3 w-full max-w-[290px] py-2.5 text-[11px]"
                  >
                    Tiup Kedua Lilin 23
                  </PacedButton>
                </>
              ) : (
                <div className="animate-slow-bloom mt-1 flex items-center justify-center gap-2 font-pixel text-[11px] text-rose-deep">
                  <PixelHeart className="h-4 w-4" color="#F48FB1" />
                  <span>Semoga semua doamu terkabul!</span>
                  <PixelHeart className="h-4 w-4" color="#F48FB1" />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Stage 2: Plain Regular Text Birthday Letter */}
      {letterUnlocked && (
        <article className="animate-slow-bloom pixel-panel bg-cream p-5">
          <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-ink/20 pb-3">
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-rose-deep" />
              <h2 className="font-pixel text-[12px] text-ink">
                Surat Untuk Zalfa
              </h2>
            </div>
            <span className="font-body text-[12px] font-normal text-ink-muted">
              Level 23
            </span>
          </div>

          <div className="space-y-4 font-body text-[15px] font-normal not-italic leading-[1.85] text-[#3F2D36]">
            {BIRTHDAY_LETTER_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx} className="font-normal not-italic">
                {paragraph}
              </p>
            ))}

            <div className="pt-2 font-normal not-italic">
              <p className="font-normal not-italic">Dari pacarmu,</p>
              <p className="font-normal not-italic">Fairuz</p>
            </div>
          </div>
        </article>
      )}

      {/* Stage 3: Interactive Heart-Stamped Couple Photobooth Scrapbook */}
      {letterUnlocked && (
        <div className="animate-slow-bloom pixel-panel bg-cream p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-rose-deep" />
              <h2 className="font-pixel text-[12px] text-ink">
                Our Photobooth Memories
              </h2>
            </div>
            <span className="bg-blush px-2 py-0.5 text-[10px] text-ink pixel-badge">
              {lovedPhotos.length} ♥
            </span>
          </div>

          <p className="mb-3 font-body text-[12.5px] text-ink-muted">
            Tap foto untuk memperbesar, atau tap ikon hati buat menandai favorit
            kamu
          </p>

          <div className="grid grid-cols-2 gap-3">
            {COUPLE_PHOTOS.map((photo, idx) => {
              const isLoved = lovedPhotos.includes(idx);
              return (
                <div
                  key={photo.src}
                  className={`pixel-photo-frame flex flex-col text-left transition-transform ${
                    idx === COUPLE_PHOTOS.length - 1 &&
                    COUPLE_PHOTOS.length % 2 === 1
                      ? 'col-span-2'
                      : ''
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      audioManager.playClick();
                      onOpenLightbox(COUPLE_PHOTOS, idx);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenLightbox(COUPLE_PHOTOS, idx);
                      }
                    }}
                    className={`relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded bg-stage ${
                      idx === COUPLE_PHOTOS.length - 1 &&
                      COUPLE_PHOTOS.length % 2 === 1
                        ? 'aspect-[4/3] max-h-[240px]'
                        : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={(e) => toggleLovePhoto(idx, e)}
                      aria-label={
                        isLoved
                          ? 'Hapus tanda hati pada foto'
                          : 'Beri tanda hati pada foto'
                      }
                      className={`absolute left-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink transition-transform active:scale-90 ${
                        isLoved ? 'bg-blush scale-105' : 'bg-cream/90'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          isLoved
                            ? 'fill-rose-deep text-rose-deep'
                            : 'text-ink-muted'
                        }`}
                      />
                    </button>
                    <span className="absolute bottom-1.5 right-1.5 rounded-full border border-ink bg-cream/90 p-1 text-ink">
                      <ZoomIn className="h-3 w-3" />
                    </span>
                  </div>
                  <span className="mt-1.5 line-clamp-2 font-body text-[11px] leading-snug text-ink-muted">
                    {photo.caption}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onReplay}
            className="pixel-btn mt-5 inline-flex w-full items-center justify-center gap-2 bg-lavender px-5 py-3 text-[11px] text-ink hover:bg-[#d8cdfd]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Mainkan Lagi Dari Awal
          </button>
        </div>
      )}
    </section>
  );
};
