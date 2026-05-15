import { MAZE, MAZE_WIDTH, MAZE_HEIGHT, CELL_SIZE } from '../data/maze';

const GameBoard = ({ playerPos, character, monsters, triggeredTraps }) => {
  return (
    <div className="maze" style={{ 
      gridTemplateColumns: `repeat(${MAZE_WIDTH}, ${CELL_SIZE}px)`,
      gridTemplateRows: `repeat(${MAZE_HEIGHT}, ${CELL_SIZE}px)`
    }}>
      {MAZE.map((row, y) => row.map((cell, x) => {
        let content = '';
        let cellClass = 'cell';
        
        if (cell === 1) {
          cellClass = 'cell wall';
        } else if (cell === 2) {
          cellClass = 'cell trap';
          const isTriggered = triggeredTraps.includes(`${x},${y}`);
          if (!isTriggered) content = '🕳️';
        } else if (cell === 4) {
          cellClass = 'cell exit';
        } else if (cell === 5) {
          cellClass = 'cell lava';
        } else {
          cellClass = 'cell path';
        }
        
        if (playerPos.x === x && playerPos.y === y) {
          content = character?.icon || '🧙';
          cellClass += ' player';
        } else {
          const monster = monsters.find(m => m.x === x && m.y === y);
          if (monster) content = monster.type;
        }
        
        return (
          <div key={`${x}-${y}`} className={cellClass}>
            {content}
          </div>
        );
      }))}
    </div>
  );
};

export default GameBoard;