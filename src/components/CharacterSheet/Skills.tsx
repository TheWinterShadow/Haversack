/**
 * Skills Component
 * Displays all 18 skills with proficiency toggles and calculated bonuses
 */

import type { Character } from '@/types/character';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { SKILL_NAMES } from '@/core/enums/constants';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './Skills.css';

interface SkillsProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

/**
 * Skills component
 * Displays all skills with calculated bonuses
 */
export function Skills({ character, onUpdate }: SkillsProps): JSX.Element {
  const calculator = getCharacterCalculator();

  const toggleProficiency = (skillName: string): void => {
    const updated = {
      ...character,
      skills: {
        ...character.skills,
        [skillName]: {
          ...character.skills[skillName],
          proficient: !character.skills[skillName]?.proficient,
        },
      },
    };
    onUpdate(updated);
  };

  const toggleExpertise = (skillName: string): void => {
    const skill = character.skills[skillName];
    if (!skill?.proficient) {
      return; // Can't have expertise without proficiency
    }
    const updated = {
      ...character,
      skills: {
        ...character.skills,
        [skillName]: {
          ...skill,
          expertise: !skill.expertise,
        },
      },
    };
    onUpdate(updated);
  };

  return (
    <div className="skills">
      <h3 className="skills__title">Skills</h3>
      <div className="skills__list">
        {SKILL_NAMES.map((skillName) => {
          const skill = character.skills[skillName] || { proficient: false };
          const bonus = calculator.calculateSkillBonus(character, skillName);
          const bonusDisplay = bonus >= 0 ? `+${bonus}` : `${bonus}`;

          return (
            <div
              key={skillName}
              className={`skills__item ${skill.proficient ? 'skills__item--proficient' : ''} ${skill.expertise ? 'skills__item--expertise' : ''}`}
            >
              <label className="skills__label">
                <input
                  type="checkbox"
                  checked={skill.proficient}
                  onChange={() => toggleProficiency(skillName)}
                  className="skills__checkbox"
                />
                {skill.proficient && (
                  <button
                    className={`skills__expertise ${skill.expertise ? 'skills__expertise--active' : ''}`}
                    onClick={() => toggleExpertise(skillName)}
                    type="button"
                    title={skill.expertise ? 'Remove expertise' : 'Add expertise'}
                  >
                    ⭐
                  </button>
                )}
                <span className="skills__name">{skillName}</span>
              </label>
              <div className="skills__bonus">{bonusDisplay}</div>
              <DiceRoller
                notation="d20"
                label={skillName}
                modifier={bonus}
                characterName={character.name}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
