import { useState, useEffect, useRef } from 'react';
import CharacterSelect from './components/CharacterSelect';
import GameBoard from './components/GameBoard';
import GameUI from './components/GameUI';
import PauseMenu from './components/PauseMenu';
import GameOver from './components/GameOver';
import useGameLogic from './hooks/useGameLogic';
import useCombat from './hooks/useCombat';
import useKeyboard from './hooks/useKeyboard';
import { MONSTERS } from './data/monsters';
import './styles/game.css';

function App() {
  const [gameState, setGameState] = useState('characterSelect');
  const [character, setCharacter] = useState(null);
  const [showFullscreenBtn, setShowFullscreenBtn] = useState(true);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setShowFullscreenBtn(false);
      } else {
        await document.exitFullscreen();
        setShowFullscreenBtn(true);
      }
    } catch (err) {
      console.log(err);
    }
  };

  if (gameState === 'characterSelect') {
    return (
      <CharacterSelect
        onSelectCharacter={(char) => {
          setCharacter(char);
          setGameState('playing');
        }}
        onFullscreen={toggleFullscreen}
        showFullscreenBtn={showFullscreenBtn}
      />
    );
  }

  return (
    <GamePlay
      character={character}
      gameState={gameState}
      setGameState={setGameState}
      setCharacter={setCharacter}
    />
  );
}

function GamePlay({ character, gameState, setGameState, setCharacter }) {
  const gameRef = useRef(null);

  const gameLogic = useGameLogic(
    character,
    gameState,
    setGameState,
    MONSTERS
  );

  const combat = useCombat(
    character,
    gameLogic.playerPos,
    gameLogic.monsters,
    gameLogic.setMonsters,
    gameLogic.setHealth
  );

  useEffect(() => {
    gameRef.current?.focus();
  }, []);

  useEffect(() => {
    gameLogic.setIsBlocked(combat.defenseMode);
  }, [combat.defenseMode]);

  const resetGame = () => {
    setGameState('characterSelect');
    setCharacter(null);
  };

  useKeyboard({
    onUp: () =>
      gameState === 'playing' &&
      gameLogic.movePlayer(
        gameLogic.playerPos.x,
        gameLogic.playerPos.y - 1
      ),

    onDown: () =>
      gameState === 'playing' &&
      gameLogic.movePlayer(
        gameLogic.playerPos.x,
        gameLogic.playerPos.y + 1
      ),

    onLeft: () =>
      gameState === 'playing' &&
      gameLogic.movePlayer(
        gameLogic.playerPos.x - 1,
        gameLogic.playerPos.y
      ),

    onRight: () =>
      gameState === 'playing' &&
      gameLogic.movePlayer(
        gameLogic.playerPos.x + 1,
        gameLogic.playerPos.y
      ),

    onJump: () => gameLogic.jump(),

    onEscape: () => {
      if (gameState === 'playing') setGameState('paused');
      else if (gameState === 'paused') setGameState('playing');
    },

    onLeftClick: () => combat.meleeAttack(),
    onRightClick: () => combat.activateShield(),
    onKeyQ: () => combat.rangedAttack(),
    onKeyE: () => combat.heal()
  });

  if (gameState === 'gameOver') {
    return (
      <GameOver
        health={gameLogic.health}
        time={gameLogic.time}
        collectedItems={gameLogic.collectedItems}
        onRestart={resetGame}
      />
    );
  }

  return (
    <div
      ref={gameRef}
      className="game-container"
      tabIndex={0}
      onContextMenu={(e) => e.preventDefault()}
    >
      <GameUI
        time={gameLogic.time}
        health={gameLogic.health}
        character={character}
        onPause={() => setGameState('paused')}
        attackCooldown={combat.attackCooldown}
        abilityCooldown={combat.abilityCooldown}
        defenseMode={combat.defenseMode}
      />

      <GameBoard
        playerPos={gameLogic.playerPos}
        character={character}
        monsters={gameLogic.monsters}
        triggeredTraps={gameLogic.triggeredTraps}
      />

      {gameState === 'paused' && (
        <PauseMenu
          onResume={() => setGameState('playing')}
          onQuit={resetGame}
        />
      )}
    </div>
  );
}

export default App;