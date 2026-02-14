/**
 * D&D Beyond style: second row - Proficiency, Speed, Heroic Inspiration, Initiative, AC, HP, Defenses, Conditions
 */

import type { Character } from '@/types/character';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './DDBCombatRow.css';

interface DDBCombatRowProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

export function DDBCombatRow({ character, onUpdate }: DDBCombatRowProps): JSX.Element {
  const pb = character.proficiencyBonus >= 0 ? `+${character.proficiencyBonus}` : String(character.proficiencyBonus);
  const init = character.initiative >= 0 ? `+${character.initiative}` : String(character.initiative);
  const temp = character.hitPoints.temporary ?? '--';

  const handleHeal = (): void => {
    const raw = window.prompt('Amount to heal?', '1');
    if (raw == null) return;
    const amount = Math.max(0, parseInt(raw, 10) || 0);
    if (amount <= 0) return;
    onUpdate({
      ...character,
      hitPoints: {
        ...character.hitPoints,
        current: Math.min(character.hitPoints.max, character.hitPoints.current + amount),
      },
    });
  };
  const handleDamage = (): void => {
    const raw = window.prompt('Amount of damage?', '1');
    if (raw == null) return;
    const amount = Math.max(0, parseInt(raw, 10) || 0);
    if (amount <= 0) return;
    onUpdate({
      ...character,
      hitPoints: {
        ...character.hitPoints,
        current: Math.max(0, character.hitPoints.current - amount),
      },
    });
  };

  return (
    <div className="ddb-combat-row">
      <div className="ddb-combat-card">
        <div className="ddb-combat-card__top">Proficiency</div>
        <div className="ddb-combat-card__value">{pb}</div>
        <div className="ddb-combat-card__bottom">Bonus</div>
      </div>
      <div className="ddb-combat-card">
        <div className="ddb-combat-card__top">Walking</div>
        <div className="ddb-combat-card__value">{character.speed} ft.</div>
        <div className="ddb-combat-card__bottom">Speed</div>
      </div>
      <div className="ddb-combat-card ddb-combat-card--empty">
        <div className="ddb-combat-card__bottom">Heroic Inspiration</div>
      </div>
      <div className="ddb-combat-card ddb-combat-card--init">
        <div className="ddb-combat-card__top">Initiative</div>
        <div className="ddb-combat-card__value">{init}</div>
        <DiceRoller
          notation="d20"
          label="Initiative"
          modifier={character.initiative}
          characterName={character.name}
        />
      </div>
      <div className="ddb-combat-card ddb-combat-card--ac">
        <div className="ddb-combat-card__top">Armor</div>
        <div className="ddb-combat-card__value ddb-combat-card__value--large">{character.armorClass}</div>
        <div className="ddb-combat-card__bottom">Class</div>
      </div>
      <div className="ddb-combat-card ddb-combat-card--hp">
        <div className="ddb-combat-card__hp-line">
          Current {character.hitPoints.current} / Max {character.hitPoints.max} / Temp {temp}
        </div>
        <div className="ddb-combat-card__hp-btns">
          <button type="button" className="ddb-combat-card__hp-btn" onClick={handleHeal}>Heal</button>
          <button type="button" className="ddb-combat-card__hp-btn" onClick={handleDamage}>Damage</button>
        </div>
        <div className="ddb-combat-card__bottom">Hit Points</div>
      </div>
      <div className="ddb-combat-card ddb-combat-card--def">
        <div className="ddb-combat-card__top">Defenses</div>
        <div className="ddb-combat-card__sub">Resistances, Immunities, or Vulnerabilities</div>
      </div>
      <div className="ddb-combat-card ddb-combat-card--cond">
        <div className="ddb-combat-card__top">Conditions</div>
        <div className="ddb-combat-card__sub">Add Active Conditions</div>
      </div>
    </div>
  );
}
