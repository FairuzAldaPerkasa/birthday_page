import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoItem } from '../data/storyData';

interface LightboxModalProps {
  photos: PhotoItem[];
  index: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  twilight?: boolean;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  index,
  onClose,
  onChangeIndex,
  twilight = false,
}) => {
  const current = photos[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (photos.length > 1 && e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % photos.length);
      }
      if (photos.length > 1 && e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, photos.length, onClose, onChangeIndex]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau foto"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-[420px] p-3 ${
          twilight ? 'pixel-panel-twilight bg-twilight-card' : 'pixel-panel bg-cream'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className={`font-pixel text-[11px] ${
              twilight ? 'text-starlight' : 'text-ink-muted'
            }`}
          >
            {photos.length > 1 ? `FOTO ${index + 1} / ${photos.length}` : 'KENANGAN'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup foto"
            className={`flex h-8 w-8 items-center justify-center rounded border-2 ${
              twilight
                ? 'border-starlight bg-twilight-stage text-starlight'
                : 'border-ink bg-blush text-ink'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`flex max-h-[65dvh] items-center justify-center overflow-hidden rounded border-2 ${
            twilight ? 'border-twilight-border bg-twilight' : 'border-ink/20 bg-stage'
          }`}
        >
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[65dvh] w-full object-contain"
          />
        </div>

        <p
          className={`mt-2.5 text-center font-body text-[13px] leading-relaxed ${
            twilight ? 'text-twilight-ink' : 'text-ink'
          }`}
        >
          {current.caption}
        </p>

        {photos.length > 1 && (
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onChangeIndex((index - 1 + photos.length) % photos.length)}
              className={`flex items-center gap-1 px-3 py-1.5 text-[11px] ${
                twilight ? 'pixel-btn-twilight' : 'pixel-btn bg-lavender text-ink'
              }`}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((index + 1) % photos.length)}
              className={`flex items-center gap-1 px-3 py-1.5 text-[11px] ${
                twilight ? 'pixel-btn-twilight' : 'pixel-btn bg-rose text-cream'
              }`}
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
