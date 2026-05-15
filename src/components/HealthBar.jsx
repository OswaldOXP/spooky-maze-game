const HealthBar = ({ health, maxHealth }) => {
    const percentage = (health / maxHealth) * 100;
    
    return (
      <div className="health-bar-container">
        <div className="health-bar" style={{ width: `${percentage}%` }} />
        <div className="health-text">❤️ {Math.max(0, health)}%</div>
      </div>
    );
  };
  
  export default HealthBar;