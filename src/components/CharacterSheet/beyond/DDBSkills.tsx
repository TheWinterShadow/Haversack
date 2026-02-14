/**
 * D&D Beyond style skills panel: PROF MOD SKILL BONUS columns
 */

import type { Character } from '@/types/character';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { SKILL_NAMES } from '@/core/enums/constants';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './DDBSkills.css';

const SKILL_ABILITY_ABBR: Record<string, string> = {
  Acrobatics: 'DEX',
  'Animal Handling': 'WIS',
  Arcana: 'INT',
  Athletics: 'STR',
  Deception: 'CHA',
  History: 'INT',
  Insight: 'WIS',
  Intimidation: 'CHA',
  Investigation: 'INT',
  Medicine: 'WIS',
  Nature: 'INT',
  Perception: 'WIS',
  Performance: 'CHA',
  Persuasion: 'CHA',
  Religion: 'INT',
  'Sleight of Hand': 'DEX',
  Stealth: 'DEX',
  Survival: 'WIS',
};

interface DDBSkillsProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

export function DDBSkills({ character, onUpdate }: DDBSkillsProps): JSX.Element {
  const calc = getCharacterCalculator();

  const toggleProficiency = (skillName: string): void => {
    onUpdate({
      ...character,
      skills: {
        ...character.skills,
        [skillName]: {
          ...character.skills[skillName],
          proficient: !character.skills[skillName]?.proficient,
        },
      },
    });
  };

  return (
    <div className="ddb-skills">
      <div className="ddb-skills__header">
        <span className="ddb-skills__th ddb-skills__th--prof">Prof</span>
        <span className="ddb-skills__th ddb-skills__th--mod">Mod</span>
        <span className="ddb-skills__th ddb-skills__th--skill">Skill</span>
        <span className="ddb-skills__th ddb-skills__th--bonus">Bonus</span>
      </div>
      {SKILL_NAMES.map((skillName) => {
        const skill = character.skills[skillName] ?? { proficient: false };
        const bonus = calc.calculateSkillBonus(character, skillName);
        const bonusStr = bonus >= 0 ? `+${bonus}` : String(bonus);
        const abbr = SKILL_ABILITY_ABBR[skillName] ?? '—';
        return (
          <div key={skillName} className="ddb-skills__row">
            <button
              type="button"
              className={`ddb-skills__dot-btn ${skill.proficient ? 'ddb-skills__dot--fill' : ''}`}
              onClick={() => toggleProficiency(skillName)}
              aria-label={`${skillName} proficiency: ${skill.proficient ? 'proficient' : 'not proficient'}. Click to toggle.`}
              title="Toggle proficiency"
            />
            <span className="ddb-skills__mod">{abbr}</span>
            <span className="ddb-skills__name">{skillName}</span>
            <span className="ddb-skills__bonus">{bonusStr}</span>
            <span className="ddb-skills__roll" onClick={(e) => e.stopPropagation()}>
              <DiceRoller
                notation="d20"
                label={skillName}
                modifier={bonus}
                characterName={character.name}
              />
            </span>
          </div>
        );
      })}
    </div>
  );
}
