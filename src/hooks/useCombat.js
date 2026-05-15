import { useState } from 'react';

const useCombat = (character, playerPos, monsters, setMonsters, setHealth) => {
  const [canAttack, setCanAttack] = useState(true);
  const [canUseAbility, setCanUseAbility] = useState(true);
  const [defenseMode, setDefenseMode] = useState(false);
  const [defenseCooldown, setDefenseCooldown] = useState(false);
  const [attackCooldown, setAttackCooldown] = useState(false);
  const [abilityCooldown, setAbilityCooldown] = useState(false);

  const getAdjacentMonster = () => {
    return monsters.find(m => {
      const dx = Math.abs(m.x - playerPos.x);
      const dy = Math.abs(m.y - playerPos.y);
      return (dx === 1 && dy === 0) || (dx === 0 && dy === 1);
    });
  };

  const getRangedMonster = () => {
    // Check in straight line
    for (const monster of monsters) {
      if (monster.x === playerPos.x || monster.y === playerPos.y) {
        const dx = Math.abs(monster.x - playerPos.x);
        const dy = Math.abs(monster.y - playerPos.y);
        if (dx <= 3 || dy <= 3) return monster;
      }
    }
    return null;
  };

  const meleeAttack = () => {
    if (attackCooldown) return false;
    
    const monster = getAdjacentMonster();
    if (monster) {
      const damage = character?.attack || 15;
      setMonsters(prev => prev.filter(m => m.id !== monster.id));
      setAttackCooldown(true);
      setTimeout(() => setAttackCooldown(false), 1000);
      return true;
    }
    return false;
  };

  const rangedAttack = () => {
    if (abilityCooldown) return false;
    
    const monster = getRangedMonster();
    if (monster && character?.attackType === 'fireball') {
      const damage = character?.attack || 25;
      setMonsters(prev => prev.filter(m => m.id !== monster.id));
      setAbilityCooldown(true);
      setTimeout(() => setAbilityCooldown(false), 2000);
      return true;
    }
    return false;
  };

  const activateShield = () => {
    if (defenseCooldown) return false;
    
    setDefenseMode(true);
    setDefenseCooldown(true);
    
    // Shield lasts 3 seconds
    setTimeout(() => setDefenseMode(false), 3000);
    setTimeout(() => setDefenseCooldown(false), 5000);
    
    return true;
  };

  const heal = () => {
    if (abilityCooldown || character?.ability !== 'potion') return false;
    
    setHealth(prev => Math.min(prev + 30, character?.health || 100));
    setAbilityCooldown(true);
    setTimeout(() => setAbilityCooldown(false), 8000);
    return true;
  };

  return {
    meleeAttack,
    rangedAttack,
    activateShield,
    heal,
    canAttack,
    canUseAbility,
    defenseMode,
    attackCooldown,
    abilityCooldown,
    defenseCooldown
  };
};

export default useCombat;