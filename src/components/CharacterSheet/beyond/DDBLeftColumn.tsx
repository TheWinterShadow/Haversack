/**
 * D&D Beyond style left column: Saving Throws, Passive Senses, Character Details (proficiencies)
 */

import { useState } from 'react';
import type { Character } from '@/types/character';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import { ABILITY_NAMES, ABILITY_DISPLAY_NAMES } from '@/core/enums/constants';

const ABILITY_ABBR: Record<(typeof ABILITY_NAMES)[number], string> = {
  strength: 'STR',
  dexterity: 'DEX',
  constitution: 'CON',
  intelligence: 'INT',
  wisdom: 'WIS',
  charisma: 'CHA',
};
import './DDBLeftColumn.css';

interface DDBLeftColumnProps {
  character: Character;
  onUpdate?: (character: Character) => void;
}

function saveMod(character: Character, ability: string): number {
  const calc = getCharacterCalculator();
  const abilityKey = ability as keyof typeof character.abilities;
  const score = character.abilities[abilityKey];
  const mod = calc.calculateAbilityModifier(score, character.ruleset);
  const proficient = character.savingThrows[ability]?.proficient ?? false;
  return mod + (proficient ? character.proficiencyBonus : 0);
}

export function DDBLeftColumn({ character, onUpdate }: DDBLeftColumnProps): JSX.Element {
  const [savesExpanded, setSavesExpanded] = useState(false);
  const [sensesExpanded, setSensesExpanded] = useState(false);
  const calc = getCharacterCalculator();
  const passivePerception = 10 + calc.calculateSkillBonus(character, 'Perception');
  const passiveInsight = 10 + calc.calculateSkillBonus(character, 'Insight');
  const passiveInvestigation = 10 + calc.calculateSkillBonus(character, 'Investigation');

  const order = ['strength', 'intelligence', 'dexterity', 'wisdom', 'constitution', 'charisma'] as const;

  const toggleSavingThrow = (ability: string): void => {
    if (!onUpdate) return;
    const current = character.savingThrows[ability]?.proficient ?? false;
    onUpdate({
      ...character,
      savingThrows: {
        ...character.savingThrows,
        [ability]: { proficient: !current },
      },
    });
  };

  return (
    <div className="ddb-left-col">
      <section className="ddb-panel">
        <div className="ddb-panel__row ddb-panel__row--saves">
          {order.map((ability) => {
            const mod = saveMod(character, ability);
            const abbr = ABILITY_ABBR[ability];
            const proficient = character.savingThrows[ability]?.proficient ?? false;
            return (
              <div key={ability} className="ddb-panel__save-item">
                {onUpdate ? (
                  <button
                    type="button"
                    className={`ddb-panel__save-dot-btn ${proficient ? 'ddb-panel__save-dot--fill' : ''}`}
                    onClick={() => toggleSavingThrow(ability)}
                    aria-label={`${ABILITY_DISPLAY_NAMES[ability]} save: ${proficient ? 'proficient' : 'not proficient'}. Click to toggle.`}
                    title="Toggle proficiency"
                  />
                ) : (
                  <span className={`ddb-panel__save-dot ${proficient ? 'ddb-panel__save-dot--fill' : ''}`} aria-hidden />
                )}
                <span className="ddb-panel__save-abbr">{abbr}</span>
                <span className="ddb-panel__save-mod">{mod >= 0 ? `+${mod}` : mod}</span>
                <span onClick={(e) => e.stopPropagation()}>
                  <DiceRoller
                    notation="d20"
                    label={`${ABILITY_DISPLAY_NAMES[ability]} save`}
                    modifier={mod}
                    characterName={character.name}
                  />
                </span>
              </div>
            );
          })}
        </div>
        {savesExpanded && onUpdate && (
          <div className="ddb-panel__expand">
            <p className="ddb-panel__caption">Toggle proficiency</p>
            {ABILITY_NAMES.map((ability) => (
              <label key={ability} className="ddb-panel__check">
                <input
                  type="checkbox"
                  checked={character.savingThrows[ability]?.proficient ?? false}
                  onChange={() => toggleSavingThrow(ability)}
                />
                {ABILITY_DISPLAY_NAMES[ability]}
              </label>
            ))}
          </div>
        )}
        <p className="ddb-panel__caption">Saving Throw Modifiers</p>
        <button
          type="button"
          className="ddb-panel__btn"
          onClick={() => setSavesExpanded((e) => !e)}
          title={savesExpanded ? 'Hide proficiency options' : 'Edit saving throw proficiency'}
        >
          <span>Saving Throws</span>
          <span className="ddb-panel__btn-icon">⚙</span>
        </button>
      </section>

      <section className="ddb-panel">
        <div className="ddb-panel__row ddb-panel__row--senses">
          <div className="ddb-panel__sense">{passivePerception} Passive Perception</div>
          <div className="ddb-panel__sense">{passiveInvestigation} Passive Investigation</div>
          <div className="ddb-panel__sense">{passiveInsight} Passive Insight</div>
        </div>
        {sensesExpanded && (
          <div className="ddb-panel__expand">
            <p className="ddb-panel__detail-text">
              Passive scores = 10 + skill modifier. Edit skills in the Stats tab to change these.
            </p>
          </div>
        )}
        <p className="ddb-panel__caption">Additional Sense Types</p>
        <button
          type="button"
          className="ddb-panel__btn"
          onClick={() => setSensesExpanded((e) => !e)}
          title={sensesExpanded ? 'Hide sense info' : 'About passive senses'}
        >
          <span>Senses</span>
          <span className="ddb-panel__btn-icon">⚙</span>
        </button>
      </section>

      <section className="ddb-panel ddb-panel--details">
        <h4 className="ddb-panel__detail-head">Armor</h4>
        <p className="ddb-panel__detail-text">
          {character.proficiencies.armor.length ? character.proficiencies.armor.join(', ') : '—'}
        </p>
        <h4 className="ddb-panel__detail-head">Weapons</h4>
        <p className="ddb-panel__detail-text">
          {character.proficiencies.weapons.length ? character.proficiencies.weapons.join(', ') : '—'}
        </p>
        <h4 className="ddb-panel__detail-head">Tools</h4>
        <p className="ddb-panel__detail-text">
          {character.proficiencies.tools.length ? character.proficiencies.tools.join(', ') : '—'}
        </p>
        <h4 className="ddb-panel__detail-head">Languages</h4>
        <p className="ddb-panel__detail-text">
          {character.proficiencies.languages.length ? character.proficiencies.languages.join(', ') : '—'}
        </p>
      </section>
    </div>
  );
}
