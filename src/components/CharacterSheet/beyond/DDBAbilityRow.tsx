/**
 * D&D Beyond style: row of 6 ability cards (shield shape, modifier + score in circle)
 */

import type { Character } from '@/types/character';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { ABILITY_NAMES, ABILITY_DISPLAY_NAMES } from '@/core/enums/constants';
import './DDBAbilityRow.css';

interface DDBAbilityRowProps {
  character: Character;
}

export function DDBAbilityRow({ character }: DDBAbilityRowProps): JSX.Element {
  const calc = getCharacterCalculator();

  return (
    <div className="ddb-ability-row">
      {ABILITY_NAMES.map((key) => {
        const score = character.abilities[key];
        const modifier = calc.calculateAbilityModifier(score, character.ruleset);
        const modStr = modifier >= 0 ? `+${modifier}` : String(modifier);
        const label = ABILITY_DISPLAY_NAMES[key].toUpperCase().replace(' ', '\u00A0');
        return (
          <div key={key} className="ddb-ability-card">
            <div className="ddb-ability-card__mod">{modStr}</div>
            <div className="ddb-ability-card__label">{label}</div>
            <div className="ddb-ability-card__score">{score}</div>
          </div>
        );
      })}
    </div>
  );
}
