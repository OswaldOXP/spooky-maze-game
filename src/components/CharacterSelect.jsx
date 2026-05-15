import { useState } from 'react';
import { CHARACTERS } from '../data/characters';

const CharacterSelect = ({ onSelectCharacter, onFullscreen, showFullscreenBtn }) => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="screen character-select">
      <h1 className="title">🎃 ESCAPE THE MAZE 🎃</h1>
      <p className="subtitle">Choose your champion...</p>

      <div className="character-grid">
        {CHARACTERS.map((char) => (
          <div
            key={char.id}
            className={`character-card ${selected?.id === char.id ? 'selected' : ''}`}
            onClick={() => setSelected(char)}
          >
            <div className="character-icon">{char.icon}</div>
            <div className="character-name">{char.name}</div>
            <div className="character-stats">
              <span>❤️ {char.health}</span>
              <span>⚔️ {char.attack}</span>
              <span>⚡ {char.speed}</span>
            </div>
            <div className="character-ability">{char.ability}</div>
          </div>
        ))}
      </div>

      <button
        className="start-btn"
        disabled={!selected}
        onClick={() => selected && onSelectCharacter(selected)}
      >
        START GAME
      </button>

      {showFullscreenBtn && (
        <button className="fullscreen-btn" onClick={onFullscreen}>
          🖥️ Full Screen
        </button>
      )}
    </div>
  );
};

export default CharacterSelect;