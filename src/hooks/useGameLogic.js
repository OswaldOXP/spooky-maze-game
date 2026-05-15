import { useState, useEffect } from 'react';
import { MAZE } from '../data/maze';
import { isValidMove, isLava, isTrap, isExit } from '../utils/collision';

const useGameLogic = (character, gameState, setGameState, initialMonsters) => {
  const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
  const [time, setTime] = useState(0);
  const [health, setHealth] = useState(character?.health || 100);
  const [triggeredTraps, setTriggeredTraps] = useState([]);
  const [monsters, setMonsters] = useState(initialMonsters);
  const [isJumping, setIsJumping] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [collectedItems] = useState([]);

  useEffect(() => {
    let interval;
    if (gameState === 'playing') {
      interval = setInterval(() => setTime((t) => t + 0.1), 100);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  useEffect(() => {
    if (health <= 0) setGameState('gameOver');
  }, [health]);

  const movePlayer = (newX, newY) => {
    const cell = MAZE[newY]?.[newX];

    if (cell === 5 && isJumping) {
      setPlayerPos({ x: newX, y: newY });
      return true;
    }

    if (!isValidMove(MAZE, newX, newY)) return false;

    if (isLava(MAZE, newX, newY) && !isJumping) {
      setHealth((h) => h - 25);
    }

    if (
      isTrap(MAZE, newX, newY) &&
      !triggeredTraps.includes(`${newX},${newY}`)
    ) {
      setHealth((h) => h - 10);
      setTriggeredTraps((prev) => [...prev, `${newX},${newY}`]);
    }

    if (isExit(MAZE, newX, newY)) {
      setGameState('gameOver');
    }

    setPlayerPos({ x: newX, y: newY });
    return true;
  };

  const jump = () => {
    if (isJumping) return;

    setIsJumping(true);
    setTimeout(() => setIsJumping(false), 500);
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const interval = setInterval(() => {
      setMonsters((prev) =>
        prev.map((monster) => {
          let newX = monster.x;
          let newY = monster.y;

          if (monster.x < playerPos.x) newX++;
          else if (monster.x > playerPos.x) newX--;

          if (monster.y < playerPos.y) newY++;
          else if (monster.y > playerPos.y) newY--;

          if (
            MAZE[newY]?.[newX] !== 1 &&
            MAZE[newY]?.[newX] !== 5
          ) {
            return { ...monster, x: newX, y: newY };
          }

          return monster;
        })
      );
    }, 700);

    return () => clearInterval(interval);
  }, [playerPos, gameState]);

  useEffect(() => {
    const hit = monsters.find(
      (m) => m.x === playerPos.x && m.y === playerPos.y
    );

    if (hit && !isBlocked) {
      setHealth((h) => h - hit.attack);
    }
  }, [playerPos, monsters, isBlocked]);

  return {
    playerPos,
    setPlayerPos,
    time,
    health,
    setHealth,
    monsters,
    setMonsters,
    triggeredTraps,
    collectedItems,
    movePlayer,
    jump,
    isJumping,
    setIsBlocked
  };
};

export default useGameLogic;