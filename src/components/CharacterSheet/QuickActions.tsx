/**
 * Quick Actions Bar
 * Collapsible bar: initiative, attack, saving throws, spell attack
 */

import { useState } from 'react';
import type { Character } from '@/types/character';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import { ABILITY_NAMES, ABILITY_DISPLAY_NAMES } from '@/core/enums/constants';
import './QuickActions.css';

interface QuickActionsProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

function saveMod(character: Character, ability: string): number {
  const calc = getCharacterCalculator();
  const abilityKey = ability as keyof typeof character.abilities;
  const score = character.abilities[abilityKey];
  const mod = calc.calculateAbilityModifier(score, character.ruleset);
  const proficient = character.savingThrows[ability]?.proficient ?? false;
  const pb = character.proficiencyBonus;
  return mod + (proficient ? pb : 0);
}

export function QuickActions({ character }: QuickActionsProps): JSX.Element {
  const [expanded, setExpanded] = useState(false);
  const firstWeapon = character.weapons[0];
  const attackMod = firstWeapon
    ? (firstWeapon.type?.toLowerCase() === 'ranged'
      ? Math.floor((character.abilities.dexterity - 10) / 2)
      : Math.floor((character.abilities.strength - 10) / 2)) + character.proficiencyBonus
    : character.proficiencyBonus;

  return (
    <div className={`quick-actions ${expanded ? 'quick-actions--expanded' : ''}`}>
      <button
        type="button"
        className="quick-actions__toggle"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
      >
        <span className="quick-actions__label">Quick rolls</span>
        <span className="quick-actions__chevron" aria-hidden>{expanded ? '▼' : '▶'}</span>
      </button>
      {expanded && (
        <div className="quick-actions__content">
          <div className="quick-actions__group">
            <DiceRoller
              notation="d20"
              label="Initiative"
              modifier={character.initiative}
              characterName={character.name}
            />
          </div>
          <div className="quick-actions__group">
            {firstWeapon ? (
              <DiceRoller
                notation="d20"
                label={`${firstWeapon.name} attack`}
                modifier={attackMod}
                characterName={character.name}
              />
            ) : (
              <DiceRoller
                notation="d20"
                label="Attack"
                modifier={attackMod}
                characterName={character.name}
              />
            )}
          </div>
          <div className="quick-actions__group quick-actions__saves">
            <span className="quick-actions__saves-label">Saves</span>
            <div className="quick-actions__saves-row">
              {ABILITY_NAMES.map((ability) => {
                const mod = saveMod(character, ability);
                const displayName = ABILITY_DISPLAY_NAMES[ability];
                return (
                  <DiceRoller
                    key={ability}
                    notation="d20"
                    label={`${displayName} save`}
                    modifier={mod}
                    characterName={character.name}
                  />
                );
              })}
            </div>
          </div>
          {character.spellcasting && (
            <div className="quick-actions__group">
              <DiceRoller
                notation="d20"
                label="Spell attack"
                modifier={character.spellcasting.attackBonus}
                characterName={character.name}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
