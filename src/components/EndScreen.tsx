import { RotateCcw, GraduationCap, HelpCircle } from 'lucide-react';

interface EndScreenProps {
  onRestart: () => void;
  isActive: boolean;
}

export function EndScreen({ onRestart, isActive }: EndScreenProps) {
  return (
    <div className={`end-content ${isActive ? 'active' : ''}`}>
      <h1 className="end-title">Pembentangan tamat!</h1>

      <div className="button-group">
        <button className="btn-filled" onClick={onRestart}>
          <RotateCcw size={20} />
          Mula semula
        </button>

        <a
          className="btn-outlined"
          href="https://wordwall.net/ms/resource/20564574/pantun-budi-tingkatan-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          <HelpCircle size={20} />
          Kuiz Pantun Budi (Set 1)
        </a>

        <a
          className="btn-outlined"
          href="https://wordwall.net/ms/resource/79042316/kuiz-interaktif-pantun-budi"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GraduationCap size={20} />
          Kuiz Pantun Budi (Set 2)
        </a>
      </div>
    </div>
  );
}
