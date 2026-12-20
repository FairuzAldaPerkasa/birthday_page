import React, { useEffect, useRef, useState } from 'react';
import { AmbientParticles, ThemeMood } from './components/AmbientParticles';
import { LightboxModal } from './components/LightboxModal';
import { TopHUD } from './components/TopHUD';
import { PhotoItem } from './data/storyData';
import { Scene0Gate } from './scenes/Scene0Gate';
import { Scene1TitleStats } from './scenes/Scene1TitleStats';
import { Scene2Chapter1 } from './scenes/Scene2Chapter1';
import { Scene3Kakek } from './scenes/Scene3Kakek';
import { Scene4Bootcamp } from './scenes/Scene4Bootcamp';
import { Scene5Comeback } from './scenes/Scene5Comeback';
import { Scene6Finale } from './scenes/Scene6Finale';
import { audioManager, AudioSnapshot, SceneId } from './utils/audioManager';

interface LightboxState {
  photos: PhotoItem[];
  index: number;
}

export const App: React.FC = () => {
  const [scene, setScene] = useState<SceneId>(0);
  const [themeMood, setThemeMood] = useState<ThemeMood>('pastel');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slowFade, setSlowFade] = useState(false);
  const [audioState, setAudioState] = useState<AudioSnapshot>(
    audioManager.getSnapshot()
  );
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const navTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  const moodForScene = (target: SceneId): ThemeMood => {
    if (target === 3) return 'twilight';
    if (target === 4) return 'mist';
    return 'pastel';
  };

  const goToScene = (nextScene: SceneId) => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    const enteringKakek = nextScene === 3;
    const leavingKakek = scene === 3;
    const isEmotional = enteringKakek || leavingKakek;
    const fadeOutMs = enteringKakek ? 1450 : leavingKakek ? 1200 : 1000;
    const holdMs = enteringKakek ? 550 : 280;

    setSlowFade(isEmotional);
    setIsTransitioning(true);

    // Begin lush audio fade / reflective hush right as screen softens
    audioManager.setScene(nextScene);

    if (enteringKakek) {
      setThemeMood('dusk');
    } else if (leavingKakek && nextScene === 4) {
      setThemeMood('mist');
    } else {
      setThemeMood(moodForScene(nextScene));
    }

    navTimerRef.current = window.setTimeout(() => {
      navTimerRef.current = null;
      setScene(nextScene);
      setThemeMood(moodForScene(nextScene));
      window.scrollTo({ top: 0, behavior: 'auto' });

      holdTimerRef.current = window.setTimeout(() => {
        holdTimerRef.current = null;
        setIsTransitioning(false);
      }, holdMs);
    }, fadeOutMs);
  };

  const isTwilight = themeMood === 'twilight' || themeMood === 'dusk';

  const outerBgClass =
    themeMood === 'twilight'
      ? 'bg-twilight-stars'
      : themeMood === 'dusk'
      ? 'bg-dusk-bridge'
      : themeMood === 'mist'
      ? 'bg-morning-mist'
      : 'bg-pastel-dots';

  const stageBgClass =
    themeMood === 'twilight'
      ? 'border-twilight-border bg-twilight-stage text-twilight-ink'
      : themeMood === 'dusk'
      ? 'border-[#6b6594] bg-[#363150] text-twilight-ink'
      : themeMood === 'mist'
      ? 'border-ink bg-[#f4f0fc] text-ink sm:shadow-[0_0_40px_rgba(74,52,64,0.12)]'
      : 'border-ink bg-stage text-ink sm:shadow-[0_0_40px_rgba(74,52,64,0.12)]';

  const handleConfirmGate = () => {
    audioManager.unlockAndStart('track1');
    audioManager.playUnlock();
    goToScene(1);
  };

  const handleBack = () => {
    if (scene === 0) return;
    if (scene !== 3 && scene !== 4) {
      audioManager.playClick();
    }
    const prevScene = (scene - 1) as SceneId;
    goToScene(prevScene);
  };

  const handleReplay = () => {
    audioManager.playClick();
    audioManager.resetTracks();
    goToScene(0);
  };

  const openLightbox = (photos: PhotoItem[], index: number) => {
    setLightbox({ photos, index });
  };

  return (
    <div
      className={`relative min-h-[100dvh] w-full transition-colors ease-in-out ${
        slowFade ? 'duration-[2000ms]' : 'duration-[1400ms]'
      } ${outerBgClass}`}
    >
      <AmbientParticles mood={themeMood} />

      <main
        className={`relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col transition-colors ease-in-out sm:border-x-[3px] ${
          slowFade ? 'duration-[2000ms]' : 'duration-[1400ms]'
        } ${stageBgClass}`}
      >
        {scene > 0 && (
          <TopHUD
            scene={scene}
            themeMood={themeMood}
            audioState={audioState}
            onBack={handleBack}
            onToggleMute={() => audioManager.toggleMute()}
          />
        )}

        <div
          className={`scene-stage flex flex-1 flex-col ${
            slowFade ? 'duration-[1450ms]' : 'duration-[1050ms]'
          } ${isTransitioning ? 'scene-stage-hidden' : 'scene-stage-visible'}`}
        >
          {scene === 0 && <Scene0Gate onConfirm={handleConfirmGate} />}

          {scene === 1 && (
            <Scene1TitleStats onStartAdventure={() => goToScene(2)} />
          )}

          {scene === 2 && (
            <Scene2Chapter1
              onNextScene={() => goToScene(3)}
              onOpenLightbox={openLightbox}
            />
          )}

          {scene === 3 && (
            <Scene3Kakek
              onNextScene={() => goToScene(4)}
              onOpenLightbox={openLightbox}
            />
          )}

          {scene === 4 && (
            <Scene4Bootcamp
              onNextScene={() => goToScene(5)}
              onOpenLightbox={openLightbox}
            />
          )}

          {scene === 5 && (
            <Scene5Comeback
              onNextScene={() => goToScene(6)}
              onOpenLightbox={openLightbox}
            />
          )}

          {scene === 6 && (
            <Scene6Finale
              onReplay={handleReplay}
              onOpenLightbox={openLightbox}
            />
          )}
        </div>
      </main>

      {lightbox && (
        <LightboxModal
          photos={lightbox.photos}
          index={lightbox.index}
          twilight={isTwilight}
          onClose={() => setLightbox(null)}
          onChangeIndex={(nextIndex) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
        />
      )}
    </div>
  );
};

export default App;
