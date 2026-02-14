/**
 * Combat Stats Component
 * Horizontal strip layout: AC, Init, Speed, HP, PB, HD, Death Saves
 */

import type { Character } from '@/types/character';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './CombatStats.css';

interface CombatStatsProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

export function CombatStats({ character, onUpdate }: CombatStatsProps): JSX.Element {
  const handleHPChange = (delta: number): void => {
    const updated = {
      ...character,
      hitPoints: {
        ...character.hitPoints,
        current: Math.max(0, Math.min(character.hitPoints.max, character.hitPoints.current + delta)),
      },
    };
    onUpdate(updated);
  };

  const initDisplay = character.initiative >= 0 ? `+${character.initiative}` : character.initiative;
  const pbDisplay = character.proficiencyBonus >= 0 ? `+${character.proficiencyBonus}` : character.proficiencyBonus;

  return (
    <div className="combat-stats">
      <h3 className="combat-stats__title">Combat</h3>
      <div className="combat-stats__strip">
        <div className="combat-stats__chip">
          <span className="combat-stats__chip-label">AC</span>
          <span className="combat-stats__chip-value">{character.armorClass}</span>
        </div>
        <div className="combat-stats__chip combat-stats__chip--roll">
          <span className="combat-stats__chip-label">Init</span>
          <span className="combat-stats__chip-value">{initDisplay}</span>
          <DiceRoller
            notation="d20"
            label="Initiative"
            modifier={character.initiative}
            characterName={character.name}
          />
        </div>
        <div className="combat-stats__chip">
          <span className="combat-stats__chip-label">Speed</span>
          <span className="combat-stats__chip-value">{character.speed} ft</span>
        </div>
        <div className="combat-stats__chip combat-stats__chip--hp">
          <span className="combat-stats__chip-label">HP</span>
          <div className="combat-stats__hp">
            <button type="button" className="combat-stats__hp-btn" onClick={() => handleHPChange(-1)} aria-label="Decrease HP">−</button>
            <span className="combat-stats__hp-val">{character.hitPoints.current}/{character.hitPoints.max}</span>
            <button type="button" className="combat-stats__hp-btn" onClick={() => handleHPChange(1)} aria-label="Increase HP">+</button>
          </div>
          {character.hitPoints.temporary ? <span className="combat-stats__temp">+{character.hitPoints.temporary} temp</span> : null}
        </div>
        <div className="combat-stats__chip">
          <span className="combat-stats__chip-label">PB</span>
          <span className="combat-stats__chip-value">{pbDisplay}</span>
        </div>
        <div className="combat-stats__chip">
          <span className="combat-stats__chip-label">Hit Dice</span>
          <span className="combat-stats__chip-value">{character.hitDice.current}/{character.hitDice.max} {character.hitDice.type}</span>
        </div>
        <div className="combat-stats__chip combat-stats__chip--death">
          <span className="combat-stats__chip-label">Death</span>
          <span className="combat-stats__death-inline">
            ✓ {[1,2,3].map(i => <span key={i} className={`combat-stats__dot ${i <= character.deathSaves.successes ? 'combat-stats__dot--ok' : ''}`}>{i <= character.deathSaves.successes ? '●' : '○'}</span>)}
            {' '}✗ {[1,2,3].map(i => <span key={i} className={`combat-stats__dot ${i <= character.deathSaves.failures ? 'combat-stats__dot--fail' : ''}`}>{i <= character.deathSaves.failures ? '●' : '○'}</span>)}
          </span>
        </div>
        {character.heroicInspiration > 0 && (
          <div className="combat-stats__chip">
            <span className="combat-stats__chip-label">Inspiration</span>
            <span className="combat-stats__chip-value">{character.heroicInspiration}</span>
          </div>
        )}
      </div>
    </div>
  );
}
