import HealthBar from './HealthBar';

const GameUI = ({ time, health, character, onPause, attackCooldown, abilityCooldown, defenseMode }) => {
  return (
    <div className="game-ui">
      <div className="stats-bar">
        <div className="stat">⏱️ {time.toFixed(1)}s</div>
        <HealthBar health={health} maxHealth={character?.health || 100} />
        <div className="stat">{character?.icon} {character?.name}</div>
      </div>
      
      <div className="combat-bar">
        <div className={`combat-icon ${attackCooldown ? 'cooldown' : ''}`}>
          ⚔️ {attackCooldown && '(1s)'}
        </div>
        <div className={`combat-icon ${abilityCooldown ? 'cooldown' : ''}`}>
          🔥 {abilityCooldown && '(2s)'}
        </div>
        <div className={`combat-icon ${defenseMode ? 'active' : ''}`}>
          🛡️ {defenseMode && 'Active'}
        </div>
      </div>
      
      <button className="pause-btn" onClick={onPause}>
        ⏸️ Pause
      </button>
    </div>
  );
};

export default GameUI;