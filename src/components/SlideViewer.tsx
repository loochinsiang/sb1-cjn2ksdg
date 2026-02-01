import { useState, useEffect, useRef, useCallback } from 'react';
import { Slide, ViewMode, AnimationMode } from '../types/slide';
import { Controls } from './Controls';
import { GridView } from './GridView';
import { EndScreen } from './EndScreen';

interface SlideViewerProps {
  slides: Slide[];
}

const VIEW_MODE_NAMES = {
  default: 'View: Default',
  fit: 'View: Fit',
  stretch: 'View: Stretch',
  fill: 'View: Fill'
};

const ANIMATION_MODE_NAMES = {
  default: 'Animation: Default',
  instant: 'Animation: Instant'
};

export function SlideViewer({ slides }: SlideViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('default');
  const [animationMode, setAnimationMode] = useState<AnimationMode>('default');
  const [gridOpen, setGridOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });

  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const showToast = useCallback((message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 1500);
  }, []);

  const moveSlide = useCallback((direction: number) => {
    if (isAnimating) return;

    const nextIndex = currentIndex + direction;
    let shouldFade = false;

    if (nextIndex >= slides.length) {
      setCurrentIndex(0);
      shouldFade = true;
    } else if (nextIndex < 0) {
      setCurrentIndex(slides.length - 1);
      shouldFade = true;
    } else {
      setCurrentIndex(nextIndex);
    }

    if (shouldFade && animationMode === 'default') {
      setIsAnimating(true);
      setFadeOut(true);
      setTimeout(() => {
        setFadeOut(false);
        setIsAnimating(false);
      }, 500);
    } else {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), animationMode === 'instant' ? 50 : 600);
    }
  }, [currentIndex, slides.length, isAnimating, animationMode]);

  const jumpToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setFadeOut(true);
    setTimeout(() => {
      setFadeOut(false);
      setIsAnimating(false);
    }, animationMode === 'instant' ? 50 : 500);
  }, [isAnimating, animationMode]);

  const cycleViewMode = useCallback(() => {
    const modes: ViewMode[] = ['default', 'fit', 'stretch', 'fill'];
    const currentModeIndex = modes.indexOf(viewMode);
    const nextMode = modes[(currentModeIndex + 1) % modes.length];
    setViewMode(nextMode);
    showToast(VIEW_MODE_NAMES[nextMode]);
  }, [viewMode, showToast]);

  const cycleAnimationMode = useCallback(() => {
    const nextMode: AnimationMode = animationMode === 'default' ? 'instant' : 'default';
    setAnimationMode(nextMode);
    showToast(ANIMATION_MODE_NAMES[nextMode]);
  }, [animationMode, showToast]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        moveSlide(1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveSlide(-1);
      }
      if (e.key === 'v' || e.key === 'V') cycleViewMode();
      if (e.key === 'g' || e.key === 'G') setGridOpen(prev => !prev);
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [moveSlide, cycleViewMode]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) moveSlide(1);
      else moveSlide(-1);
    }
  };

  const progress = ((currentIndex) / (slides.length - 1)) * 100;
  const currentSlide = slides[currentIndex];

  return (
    <>
      <div className="progress-track">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <div className={`toast ${toast.show ? 'show' : ''}`}>
        {toast.message}
      </div>

      <GridView
        slides={slides}
        currentIndex={currentIndex}
        isOpen={gridOpen}
        onClose={() => setGridOpen(false)}
        onSlideClick={jumpToSlide}
      />

      <div
        className={`deck-viewport ${fadeOut ? 'fading-out' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          className="deck-track"
          style={{
            transform: `translateX(-${currentIndex * 100}vw)`,
            transition: animationMode === 'instant' || fadeOut ? 'none' : 'transform 0.6s cubic-bezier(0.2, 0.0, 0.0, 1.0)'
          }}
        >
          {slides.map((slide, index) => (
            <div key={slide.id} className={`slide ${index === currentIndex ? 'active' : ''}`}>
              {slide.isEndScreen ? (
                <EndScreen
                  onRestart={() => jumpToSlide(0)}
                  isActive={index === currentIndex}
                />
              ) : (
                <img
                  src={slide.imageUrl}
                  alt={slide.alt}
                  className={`slide-image mode-${viewMode} loaded`}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <Controls
        currentIndex={currentIndex}
        totalSlides={slides.length}
        onPrev={() => moveSlide(-1)}
        onNext={() => moveSlide(1)}
        onToggleGrid={() => setGridOpen(prev => !prev)}
        onCycleViewMode={cycleViewMode}
        onCycleAnimationMode={cycleAnimationMode}
        isEndScreen={currentSlide.isEndScreen || false}
      />
    </>
  );
}
