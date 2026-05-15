// Check if a position is a wall
export const isWall = (maze, x, y) => {
    return maze[y]?.[x] === 1;
  };
  
  // Check if a position is lava
  export const isLava = (maze, x, y) => {
    return maze[y]?.[x] === 5;
  };
  
  // Check if a position is a trap
  export const isTrap = (maze, x, y) => {
    return maze[y]?.[x] === 2;
  };
  
  // Check if a position is the exit
  export const isExit = (maze, x, y) => {
    return maze[y]?.[x] === 4;
  };
  
  // Check if a position is a valid move (not a wall)
  export const isValidMove = (maze, x, y) => {
    if (maze[y] === undefined || maze[y][x] === undefined) {
      return false;
    }
  
    return maze[y][x] !== 1;
  };
  
  // Check if position is within maze bounds
  export const isWithinBounds = (maze, x, y, width, height) => {
    return x >= 0 && x < width && y >= 0 && y < height;
  };
  
  // Check if player is adjacent to a specific tile type
  export const isAdjacentTo = (maze, playerX, playerY, tileType) => {
    const adjacentPositions = [
      [playerX, playerY - 1], // up
      [playerX, playerY + 1], // down
      [playerX - 1, playerY], // left
      [playerX + 1, playerY]  // right
    ];
    
    return adjacentPositions.some(([x, y]) => maze[y]?.[x] === tileType);
  };
  
  // Check if two positions are adjacent
  export const areAdjacent = (x1, y1, x2, y2) => {
    return (Math.abs(x1 - x2) === 1 && y1 === y2) || 
           (Math.abs(y1 - y2) === 1 && x1 === x2);
  };
  
  // Get distance between two positions (Manhattan distance)
  export const getDistance = (x1, y1, x2, y2) => {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
  };
  
  // Check if line of sight exists (for ranged attacks)
  export const hasLineOfSight = (maze, x1, y1, x2, y2) => {
    if (x1 !== x2 && y1 !== y2) return false; // Not in same row or column
    
    if (x1 === x2) {
      // Same column, check vertical path
      const start = Math.min(y1, y2);
      const end = Math.max(y1, y2);
      for (let y = start + 1; y < end; y++) {
        if (maze[y][x1] === 1) return false; // Wall in the way
      }
    } else {
      // Same row, check horizontal path
      const start = Math.min(x1, x2);
      const end = Math.max(x1, x2);
      for (let x = start + 1; x < end; x++) {
        if (maze[y1][x] === 1) return false; // Wall in the way
      }
    }
    return true;
  };