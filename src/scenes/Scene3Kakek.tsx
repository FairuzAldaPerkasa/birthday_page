import React, { useEffect, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { PixelStar } from '../components/PixelSprites';
import { PacedButton, SoftRevealText } from '../components/SlowPaceUI';
import { KAKEK_PHOTO, PhotoItem } from '../data/storyData';

interface Scene3KakekProps {
  onNextScene: () => void;
  onOpenLightbox: (photos: PhotoItem[], index: number) => void;
}

const PRAYER_STARS = [
  {
    id: 0,
    left: '22%',
    top: '30%',
    label: 'Doa 1',
    text: 'Terima kasih atas setiap senyum dan kasih sayang hangat Kakek selama ini.',
  },
  {
    id: 1,
    left: '50%',
    top: '20%',
    label: 'Doa 2',
    text: 'Semoga Kakek selalu tenang, damai, dan bahagia di tempat terbaikNya.',
  },
  {
    id: 2,
    left: '78%',
    top: '34%',
    label: 'Doa 3',
    text: 'Doa Zalfa akan selalu mengalir menemani Kakek dari sini.',
  },
];

export const Scene3Kakek: React.FC<Scene3KakekProps> = ({
  onNextScene,
  onOpenLightbox,
}) => {
  const [phase, setPhase] = useState<'prelude' | 'stars' | 'tribute'>('prelude');
  const [litStars, setLitStars] = useState<number[]>([]);
  const [starsReadyNext, setStarsReadyNext] = useState(false);

  useEffect(() => {
    if (litStars.length < PRAYER_STARS.length) {
      setStarsReadyNext(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStarsReadyNext(true);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [litStars.length]);

  const lightStar = (id: number) => {
    if (litStars.includes(id)) return;
    setLitStars((prev) => [...prev, id]);
  };

  if (phase === 'prelude') {
    return (
      <section className="animate-slow-bloom relative flex flex-1 flex-col justify-center px-4 py-8">
        <div className="pixel-panel-twilight w-full bg-twilight-card/90 p-6 text-center text-twilight-ink">
          <div className="inline-flex items-center justify-center rounded border-2 border-starlight/80 bg-twilight-stage px-3 py-1 font-pixel text-[10px] text-starlight">
            JEDA PERJALANAN · MALAM BINTANG
          </div>

          <div className="mt-6 space-y-5 font-body text-[15px] leading-[1.95] text-twilight-ink/95">
            <p
              className="animate-gentle-line"
              style={{ animationDelay: '1000ms' }}
            >
              Setelah semua tawa dan langkah bahagia di Jepang, perjalananmu
              sempat melambat sejenak...
            </p>
            <p
              className="animate-gentle-line text-twilight-muted"
              style={{ animationDelay: '4600ms' }}
            >
              Karena hidup tahun ini bukan cuma tentang perayaan yang ramai,
              tapi juga tentang belajar mengikhlaskan seseorang yang begitu
              berharga di hidupmu.
            </p>
            <p
              className="animate-gentle-line text-starlight"
              style={{ animationDelay: '8400ms' }}
            >
              Tarik napas pelan pelan ya, sayang...
            </p>
          </div>

          <PacedButton
            variant="twilight"
            delayMs={10500}
            waitLabel="Meresapi suasana malam bintang..."
            onClick={() => setPhase('stars')}
            className="mt-7 w-full text-[11px]"
          >
            Nyalakan Bintang Doa Untuk Kakek
          </PacedButton>
        </div>
      </section>
    );
  }

  if (phase === 'stars') {
    return (
      <section className="animate-slow-bloom relative flex flex-1 flex-col justify-center px-4 py-6">
        <div className="pixel-panel-twilight w-full bg-twilight-card/90 p-5 text-center text-twilight-ink">
          <span className="rounded border-2 border-starlight/80 bg-twilight-stage px-2.5 py-1 font-pixel text-[10px] text-starlight">
            BINTANG DOA · {litStars.length} / {PRAYER_STARS.length}
          </span>

          <h1 className="mt-3 font-pixel text-[15px] leading-snug text-twilight-ink">
            Sentuh Tiga Bintang Untuk Kakek
          </h1>

          <p className="mt-1.5 font-body text-[13px] text-twilight-muted">
            Tap setiap bintang pelan pelan untuk menyalakan doa hangat dari hati
          </p>

          <div className="relative mt-4 h-44 w-full overflow-hidden rounded-lg border-2 border-twilight-border/60 bg-gradient-to-b from-[#15172b] via-[#1d1f36] to-[#282b4d]">
            {PRAYER_STARS.map((star) => {
              const isLit = litStars.includes(star.id);
              return (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => lightStar(star.id)}
                  aria-label={`Nyalakan ${star.label}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 p-2 transition-all duration-[1000ms]"
                  style={{ left: star.left, top: star.top }}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-[1000ms] ${
                      isLit
                        ? 'scale-110 bg-starlight/20 shadow-[0_0_24px_rgba(255,230,167,0.65)]'
                        : 'bg-white/5 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <PixelStar
                      className={`h-7 w-7 transition-all duration-[1000ms] ${
                        isLit ? 'animate-twinkle' : ''
                      }`}
                      color={isLit ? '#FFE6A7' : '#858AB8'}
                    />
                  </span>
                  <span
                    className={`mt-1 block font-pixel text-[9px] transition-colors duration-700 ${
                      isLit ? 'text-starlight' : 'text-twilight-muted/70'
                    }`}
                  >
                    {star.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 min-h-[108px] space-y-2.5 text-left font-body text-[13px] leading-relaxed">
            {PRAYER_STARS.map((star) => {
              const isLit = litStars.includes(star.id);
              if (!isLit) return null;
              return (
                <p
                  key={star.id}
                  className="animate-gentle-line rounded-lg border border-starlight/35 bg-twilight-stage/70 px-3 py-2 text-twilight-ink/95"
                >
                  {star.text}
                </p>
              );
            })}
          </div>

          {starsReadyNext && (
            <button
              type="button"
              onClick={() => setPhase('tribute')}
              className="pixel-btn-twilight animate-slow-bloom mt-4 w-full px-5 py-3.5 text-[11px]"
            >
              Buka Foto Kenangan Bersama Kakek
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="animate-slow-bloom relative flex flex-1 flex-col justify-center px-4 py-6">
      <div className="pixel-panel-twilight w-full bg-twilight-card/95 p-5 text-twilight-ink">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded border-2 border-starlight bg-twilight-stage px-2.5 py-1 font-pixel text-[10px] text-starlight">
            STARLIGHT MEMORY
          </span>
          <span className="font-body text-[11px] text-twilight-muted">
            Chapter 2 · Doa &amp; Rindu
          </span>
        </div>

        <h1 className="mt-3 font-pixel text-[16px] leading-snug text-twilight-ink">
          Mengenang Almarhum Kakek
        </h1>

        <div className="mt-4 pixel-photo-frame-twilight animate-slow-bloom">
          <button
            type="button"
            onClick={() => onOpenLightbox([KAKEK_PHOTO], 0)}
            aria-label="Perbesar foto bersama Kakek"
            className="relative flex max-h-[340px] w-full items-center justify-center overflow-hidden rounded bg-twilight"
          >
            <img
              src={KAKEK_PHOTO.src}
              alt={KAKEK_PHOTO.alt}
              className="max-h-[340px] w-full object-contain"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-starlight bg-twilight-stage/90 px-2 py-0.5 font-body text-[10px] text-starlight">
              <ZoomIn className="h-3 w-3" />
              Zoom
            </span>
          </button>
          <p className="mt-2 text-center font-body text-[12px] text-twilight-muted">
            {KAKEK_PHOTO.caption}
          </p>
        </div>

        <div className="mt-4 space-y-3 font-body text-[14px] leading-relaxed text-twilight-ink/95">
          <SoftRevealText
            text="Di tengah semua kebahagiaan tahun ini, ada satu momen yang paling berat buat kamu. Sepulang dari Jepang, kamu harus kehilangan sosok Kakek yang begitu kamu sayangi."
            speedMs={36}
            startDelayMs={700}
            resetKey="kakek-p1"
          />
          <SoftRevealText
            text="Kalau rindu datang, kirimkan doa terbaik buat Kakek ya. Di atas sana Kakek pasti sudah tenang, tersenyum hangat, dan bangga luar biasa melihat cucunya tumbuh menjadi pribadi yang lembut, kuat, dan berhasil meraih gelar Sarjana Teknik."
            speedMs={34}
            startDelayMs={5200}
            resetKey="kakek-p2"
          />
        </div>

        <PacedButton
          variant="twilight"
          delayMs={8000}
          waitLabel="Mengirim peluk dan doa terbaik..."
          onClick={onNextScene}
          className="mt-5 w-full text-[11px]"
        >
          Melangkah Pelan Menuju Pagi Baru
        </PacedButton>
      </div>
    </section>
  );
};
