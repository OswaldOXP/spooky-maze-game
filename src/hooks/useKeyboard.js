import { useEffect, useRef } from 'react';

const useKeyboard = (callbacks) => {
  // Use ref to store callbacks to avoid re-registering events
  const callbacksRef = useRef(callbacks);
  
  useEffect(() => {
    callbacksRef.current = callbacks;
  }, [callbacks]);
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      const currentCallbacks = callbacksRef.current;
      const gameKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'W', 's', 'S', 'a', 'A', 'd', 'D', ' ', 'Space', 'Escape', 'q', 'Q', 'e', 'E'];
      
      if (gameKeys.includes(e.key) || e.key === ' ' || e.key === 'Space') {
        e.preventDefault();
      }
      
      switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          currentCallbacks.onUp?.();
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          currentCallbacks.onDown?.();
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          currentCallbacks.onLeft?.();
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          currentCallbacks.onRight?.();
          break;
        case ' ':
        case 'Space':
          currentCallbacks.onJump?.();
          break;
        case 'Escape':
          currentCallbacks.onEscape?.();
          break;
        case 'q':
        case 'Q':
          currentCallbacks.onKeyQ?.();
          break;
        case 'e':
        case 'E':
          currentCallbacks.onKeyE?.();
          break;
        default:
          break;
      }
    };

    const handleMouseDown = (e) => {
      const currentCallbacks = callbacksRef.current;
      if (e.button === 0) {
        e.preventDefault();
        currentCallbacks.onLeftClick?.();
      }
      if (e.button === 2) {
        e.preventDefault();
        currentCallbacks.onRightClick?.();
      }
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
      return false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []); // Empty dependency array - only runs once
};

export default useKeyboard;