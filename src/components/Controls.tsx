import { useState, useEffect } from 'react';
import {
  Settings,
  Grid3x3,
  Maximize,
  Minimize,
  Expand,
  Zap,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { ViewMode, AnimationMode } from '../types/slide';

interface ControlsProps {
  currentIndex: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onToggleGrid: () => void;
  onCycleViewMode: () => void;
  onCycleAnimationMode: () => void;
  isEndScreen: boolean;
}

export function Controls({
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
  onToggleGrid,
  onCycleViewMode,
  onCycleAnimationMode,
  isEndScreen
}: ControlsProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="controls-overlay">
      <div className="control-group">
        <button
          className="icon-btn"
          onClick={() => setSettingsOpen(!settingsOpen)}
          title="Settings"
        >
          <Settings className={`rotate-icon ${settingsOpen ? 'active' : ''}`} size={20} />
        </button>

        <div className={`settings-drawer ${settingsOpen ? 'open' : ''}`}>
          <button className="icon-btn" onClick={onToggleGrid} title="Grid Overview">
            <Grid3x3 size={20} />
          </button>

          <button className="icon-btn" onClick={toggleFullscreen} title="Toggle Fullscreen">
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>

          <button className="icon-btn" onClick={onCycleViewMode} title="Change View Mode">
            <Expand size={20} />
          </button>

          <button className="icon-btn" onClick={onCycleAnimationMode} title="Toggle Animation">
            <Zap size={20} />
          </button>
        </div>

        <div className="separator-line" />

        <button className="icon-btn" onClick={onPrev}>
          <ChevronLeft size={20} />
        </button>

        <span className="counter">
          {isEndScreen ? 'End' : `${currentIndex + 1} / ${totalSlides - 1}`}
        </span>

        <button className="icon-btn" onClick={onNext}>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
