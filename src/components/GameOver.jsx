const GameOver = ({ health, time, collectedItems, onRestart }) => {
    const escaped = health > 0;
    
    return (
      <div className="screen game-over">
        <h1>{escaped ? '🏆 ESCAPED! 🏆' : '💀 YOU DIED 💀'}</h1>
        <div className="stats">
          <p>⏱️ Time: {time.toFixed(1)} seconds</p>
          <p>❤️ Health: {Math.max(0, health)}%</p>
          <p>📦 Items Found: {collectedItems.length}</p>
        </div>
        <button className="restart-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    );
  };
  
  export default GameOver;