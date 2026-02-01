import { Flag } from 'lucide-react';
import { Slide } from '../types/slide';

interface GridViewProps {
  slides: Slide[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSlideClick: (index: number) => void;
}

export function GridView({ slides, currentIndex, isOpen, onClose, onSlideClick }: GridViewProps) {
  return (
    <div
      className={`grid-view ${isOpen ? 'show' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="grid-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`grid-item ${index === currentIndex ? 'active' : ''}`}
            onClick={() => {
              onSlideClick(index);
              onClose();
            }}
          >
            {slide.isEndScreen ? (
              <div className="grid-item-end">
                <Flag size={32} />
              </div>
            ) : (
              <img src={slide.imageUrl} alt={slide.alt} loading="lazy" />
            )}
            <div className="grid-label">
              {slide.isEndScreen ? 'End' : index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
