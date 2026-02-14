/**
 * Ability Scores Component
 * Displays and allows editing of ability scores with auto-calculated modifiers
 */

import { useState } from 'react';
import type { Character } from '@/types/character';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { ABILITY_NAMES } from '@/core/enums/constants';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './AbilityScores.css';

interface AbilityScoresProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

/**
 * AbilityScores component
 * Displays ability scores with calculated modifiers
 */
export function AbilityScores({ character, onUpdate }: AbilityScoresProps): JSX.Element {
  const calculator = getCharacterCalculator();
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');

  const handleAbilityChange = (ability: keyof typeof character.abilities, value: number): void => {
    const updated = {
      ...character,
      abilities: {
        ...character.abilities,
        [ability]: Math.max(1, Math.min(30, value)),
      },
    };
    onUpdate(updated);
  };

  const startEdit = (ability: string, currentValue: number): void => {
    setEditing(ability);
    setEditValue(currentValue.toString());
  };

  const finishEdit = (ability: keyof typeof character.abilities): void => {
    const value = parseInt(editValue, 10);
    if (!isNaN(value)) {
      handleAbilityChange(ability, value);
    }
    setEditing(null);
  };

  return (
    <div className="ability-scores">
      <h3 className="ability-scores__title">Ability Scores</h3>
      <div className="ability-scores__grid">
        {ABILITY_NAMES.map((ability) => {
          const score = character.abilities[ability];
          const modifier = calculator.calculateAbilityModifier(score, character.ruleset);
          const modifierDisplay = modifier >= 0 ? `+${modifier}` : `${modifier}`;

          return (
            <div key={ability} className="ability-scores__item">
              <label className="ability-scores__label">{ability.charAt(0).toUpperCase() + ability.slice(1)}</label>
              {editing === ability ? (
                <input
                  className="ability-scores__input"
                  type="number"
                  min="1"
                  max="30"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={() => finishEdit(ability)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      finishEdit(ability);
                    }
                  }}
                  autoFocus
                />
              ) : (
                <div
                  className="ability-scores__score"
                  onClick={() => startEdit(ability, score)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      startEdit(ability, score);
                    }
                  }}
                >
                  {score}
                </div>
              )}
              <div className="ability-scores__modifier">{modifierDisplay}</div>
              <DiceRoller
                notation="d20"
                label={`${ability.charAt(0).toUpperCase() + ability.slice(1)} Check`}
                modifier={modifier}
                characterName={character.name}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
