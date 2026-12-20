import React, { useEffect, useState } from 'react';
import { ChevronLeft, Volume2, VolumeX } from 'lucide-react';
import { AudioSnapshot, SceneId, audioManager } from '../utils/audioManager';
import { ThemeMood } from './AmbientParticles';
import { KeepsakeId, PixelKeepsakeIcon } from './PixelSprites';

interface TopHUDProps {
  scene: SceneId;
  themeMood: ThemeMood;
  audioState: AudioSnapshot;
  onBack: () => void;
  onToggleMute: () => void;
}

interface KeepsakeItem {
  id: KeepsakeId;
  minScene: SceneId;
  name: string;
  desc: string;
}

const KEEPSAKES: KeepsakeItem[] = [
  {
    id: 'ribbon',
    minScene: 1,
    name: 'Pita Level 23',
    desc: 'Kartu resmi Hadiya Zalfa Amanda, S.T. yang ulang tahun ke 23.',
  },
  {
    id: 'toga',
    minScene: 2,
    name: 'Lencana S.T. & Kyoto',
    desc: 'Kenangan magang Sasa Inti, wisuda Teknik Industri UI, dan Jepang.',
  },
  {
    id: 'star',
    minScene: 3,
    name: 'Bintang Doa Kakek',
    desc: 'Cahaya doa dan rindu hangat yang selalu hidup untuk Kakek.',
  },
  {
    id: 'potion',
    minScene: 4,
    name: 'Ramuan Upgrade Value',
    desc: 'Bukti ketangguhan kamu bangkit ikut bootcamp walau sempat sedih.',
  },
  {
    id: 'medal',
    minScene: 5,
    name: 'Medali Mandiri 3B',
    desc: 'Hasil manis setelah lolos Maganghub Mandiri Batch 3B.',
  },
  {
    id: 'cake',
    minScene: 6,
    name: 'Kue Cinta Level 23',
    desc: 'Hadiah ulang tahun, surat tulus, dan album kenangan dari Fairuz.',
  },
];

export const TopHUD: React.FC<TopHUDProps> = ({
  scene,
  themeMood,
  audioState,
  onBack,
  onToggleMute,
}) => {
  const [selectedId, setSelectedId] = useState<KeepsakeId | null>(null);
  const isNight = themeMood === 'twilight' || themeMood === 'dusk';
  const stageLabel = `STAGE ${scene}/6`;

  useEffect(() => {
    setSelectedId(null);
  }, [scene]);

  const selectedItem = KEEPSAKES.find((k) => k.id === selectedId) ?? null;

  return (
    <header
      className={`sticky top-0 z-30 border-b-[3px] px-3 py-2 transition-colors duration-[1600ms] ease-in-out ${
        isNight
          ? 'border-twilight-border bg-twilight-stage/95 text-twilight-ink'
          : themeMood === 'mist'
          ? 'border-ink bg-[#f4f0fc]/95 text-ink'
          : 'border-ink bg-cream/95 text-ink'
      } backdrop-blur-sm`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke stage sebelumnya"
            className={`flex h-8 w-8 items-center justify-center rounded border-2 transition-all duration-[1200ms] active:translate-y-[1px] ${
              isNight
                ? 'border-starlight bg-twilight-card text-starlight'
                : 'border-ink bg-blush text-ink shadow-[0_2px_0_#4A3440]'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="leading-none">
            <div
              className={`font-pixel text-[10px] tracking-wide transition-colors duration-[1200ms] ${
                isNight ? 'text-starlight' : 'text-rose-deep'
              }`}
            >
              LEVEL 23
            </div>
            <div
              className={`mt-0.5 font-pixel text-[11px] transition-colors duration-[1200ms] ${
                isNight ? 'text-twilight-ink' : 'text-ink'
              }`}
            >
              {stageLabel}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={audioState.isMuted ? 'Nyalakan musik' : 'Matikan musik'}
          className={`flex max-w-[205px] items-center gap-2 rounded-full border-2 px-2.5 py-1.5 text-left transition-colors duration-[1200ms] active:translate-y-[1px] ${
            isNight
              ? 'border-twilight-border bg-twilight-card text-twilight-ink'
              : 'border-ink bg-lavender/70 text-ink shadow-[0_2px_0_#4A3440]'
          }`}
        >
          {audioState.isPlaying && !audioState.isMuted ? (
            <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
              <span
                className={`eq-bar transition-colors duration-[1200ms] ${
                  isNight ? 'bg-starlight' : 'bg-rose-deep'
                }`}
              />
              <span
                className={`eq-bar eq-bar-2 transition-colors duration-[1200ms] ${
                  isNight ? 'bg-starlight' : 'bg-rose-deep'
                }`}
              />
              <span
                className={`eq-bar eq-bar-3 transition-colors duration-[1200ms] ${
                  isNight ? 'bg-starlight' : 'bg-rose-deep'
                }`}
              />
            </span>
          ) : (
            <span className="flex h-3.5 w-3.5 items-center justify-center">
              {audioState.isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </span>
          )}

          <span className="truncate font-body text-[11px] font-medium">
            {audioState.isMuted ? 'Musik mati' : audioState.currentTrackTitle}
          </span>
        </button>
      </div>

      {/* Collectible RPG Keepsake Inventory Row */}
      <div className="mt-2 flex items-center justify-between gap-2">
        <span
          className={`font-pixel text-[9px] tracking-wide transition-colors duration-[1200ms] ${
            isNight ? 'text-twilight-muted' : 'text-ink-muted'
          }`}
        >
          KEEPSAKE
        </span>
        <div className="flex items-center gap-1.5">
          {KEEPSAKES.map((item) => {
            const unlocked = scene >= item.minScene;
            const active = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                aria-label={
                  unlocked ? `Lihat keepsake ${item.name}` : 'Keepsake belum terbuka'
                }
                onClick={() => {
                  if (!unlocked) return;
                  if (scene !== 3) audioManager.playHeart();
                  setSelectedId((prev) => (prev === item.id ? null : item.id));
                }}
                className={`flex h-6 w-6 items-center justify-center rounded border transition-all duration-500 ${
                  unlocked
                    ? isNight
                      ? active
                        ? 'scale-110 border-starlight bg-twilight-card shadow-[0_0_8px_rgba(255,230,167,0.45)]'
                        : 'border-starlight/70 bg-twilight-card hover:scale-105'
                      : active
                      ? 'scale-110 border-ink bg-butter shadow-[0_1px_0_#4A3440]'
                      : 'border-ink/80 bg-stage hover:scale-105'
                    : isNight
                    ? 'border-twilight-border/40 bg-twilight/50 opacity-45'
                    : 'border-ink/20 bg-stage/60 opacity-45'
                }`}
              >
                <PixelKeepsakeIcon
                  id={item.id}
                  unlocked={unlocked}
                  className="h-4 w-4"
                />
              </button>
            );
          })}
        </div>
      </div>

      {selectedItem && (
        <div
          className={`animate-gentle-line mt-2 flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 font-body text-[11px] leading-snug ${
            isNight
              ? 'border-starlight/70 bg-twilight-card text-twilight-ink'
              : 'border-ink bg-butter/60 text-ink'
          }`}
        >
          <span>
            <span className="font-pixel text-[9px]">{selectedItem.name}: </span>
            {selectedItem.desc}
          </span>
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="flex-shrink-0 font-pixel text-[9px] underline"
          >
            Tutup
          </button>
        </div>
      )}
    </header>
  );
};
