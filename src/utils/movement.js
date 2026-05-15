import { isValidMove, isWithinBounds, isLava, isExit, isTrap, getDistance } from './collision';

// Calculate next position when moving in a direction
export const getNextPosition = (currentX, currentY, direction) => {
  switch(direction) {
    case 'up': return { x: currentX, y: currentY - 1 };
    case 'down': return { x: currentX, y: currentY + 1 };
    case 'left': return { x: currentX - 1, y: currentY };
    case 'right': return { x: currentX + 1, y: currentY };
    default: return { x: currentX, y: currentY };
  }
};

// Check if a move is allowed (jump over gaps)
export const canMove = (maze, fromX, fromY, toX, toY, canJump = false) => {
  // Regular movement
  if (isValidMove(maze, toX, toY)) {
    return true;
  }
  
  // Jump over gaps (1 tile gap)
  if (canJump) {
    const jumpX = toX + (toX - fromX);
    const jumpY = toY + (toY - fromY);
    
    // Check if landing spot is valid after jump
    if (isValidMove(maze, jumpX, jumpY) && !isLava(maze, jumpX, jumpY)) {
      return { jumpTo: { x: jumpX, y: jumpY }, isJump: true };
    }
  }
  
  return false;
};

// Process trap effect
export const applyTrapEffect = (trapType, currentHealth, setHealth) => {
  switch(trapType) {
    case 2: // Regular trap
      setHealth(prev => prev - 10);
      return { damage: 10, message: 'Stepped on a trap! -10 HP' };
    default:
      return { damage: 0, message: null };
  }
};

// Process lava effect
export const applyLavaEffect = (currentHealth, setHealth) => {
  setHealth(prev => prev - 25);
  return { damage: 25, message: 'Burned by lava! -25 HP' };
};

// Check if player reached exit
export const checkExit = (maze, x, y, onEscape) => {
  if (isExit(maze, x, y)) {
    onEscape();
    return true;
  }
  return false;
};

// Calculate path between two points (simple BFS for monster AI)
export const findPath = (maze, startX, startY, targetX, targetY, maxSteps = 10) => {
  const queue = [{ x: startX, y: startY, steps: [] }];
  const visited = new Set();
  
  while (queue.length > 0) {
    const { x, y, steps } = queue.shift();
    const key = `${x},${y}`;
    
    if (visited.has(key)) continue;
    visited.add(key);
    
    if (x === targetX && y === targetY) {
      return steps;
    }
    
    if (steps.length >= maxSteps) continue;
    
    const neighbors = [
      { x: x, y: y - 1, dir: 'up' },
      { x: x, y: y + 1, dir: 'down' },
      { x: x - 1, y: y, dir: 'left' },
      { x: x + 1, y: y, dir: 'right' }
    ];
    
    for (const neighbor of neighbors) {
      if (isValidMove(maze, neighbor.x, neighbor.y) && !visited.has(`${neighbor.x},${neighbor.y}`)) {
        queue.push({ ...neighbor, steps: [...steps, neighbor.dir] });
      }
    }
  }
  
  return null;
};

// Get the best direction for monster to move toward player
export const getDirectionToPlayer = (monsterX, monsterY, playerX, playerY) => {
  const dx = playerX - monsterX;
  const dy = playerY - monsterY;
  
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? 'right' : 'left';
  } else {
    return dy > 0 ? 'down' : 'up';
  }
};

// Smooth movement interpolation for pixel-perfect movement
export const interpolatePosition = (startX, startY, endX, endY, progress) => {
  return {
    x: startX + (endX - startX) * progress,
    y: startY + (endY - startY) * progress
  };
};