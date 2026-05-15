const PauseMenu = ({ onResume, onQuit }) => {
    return (
      <div className="pause-overlay">
        <div className="pause-menu">
          <h2>⏸️ PAUSED</h2>
          <button onClick={onResume}>Resume</button>
          <button onClick={onQuit}>Quit to Menu</button>
        </div>
      </div>
    );
  };
  
  export default PauseMenu;