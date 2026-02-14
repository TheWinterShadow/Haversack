/**
 * Character Sidebar - Saving throws, passive senses, proficiencies (D&D Beyond style left column)
 */

import type { Character } from '@/types/character';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import { ABILITY_NAMES, ABILITY_DISPLAY_NAMES } from '@/core/enums/constants';
import './CharacterSidebar.css';

interface CharacterSidebarProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

function saveMod(character: Character, ability: string): number {
  const calc = getCharacterCalculator();
  const abilityKey = ability as keyof typeof character.abilities;
  const score = character.abilities[abilityKey];
  const mod = calc.calculateAbilityModifier(score, character.ruleset);
  const proficient = character.savingThrows[ability]?.proficient ?? false;
  return mod + (proficient ? character.proficiencyBonus : 0);
}

export function CharacterSidebar({ character }: CharacterSidebarProps): JSX.Element {
  const calc = getCharacterCalculator();
  const passivePerception = 10 + calc.calculateSkillBonus(character, 'Perception');
  const passiveInsight = 10 + calc.calculateSkillBonus(character, 'Insight');
  const passiveInvestigation = 10 + calc.calculateSkillBonus(character, 'Investigation');

  return (
    <aside className="character-sidebar">
      <section className="character-sidebar__block">
        <h3 className="character-sidebar__title">Saving Throws</h3>
        <div className="character-sidebar__saves">
          {ABILITY_NAMES.map((ability) => {
            const mod = saveMod(character, ability);
            const displayName = ABILITY_DISPLAY_NAMES[ability];
            return (
              <div key={ability} className="character-sidebar__save-row">
                <span className="character-sidebar__save-name">{displayName}</span>
                <span className="character-sidebar__save-mod">{mod >= 0 ? `+${mod}` : mod}</span>
                <DiceRoller
                  notation="d20"
                  label={`${displayName} save`}
                  modifier={mod}
                  characterName={character.name}
                />
              </div>
            );
          })}
        </div>
      </section>
      <section className="character-sidebar__block">
        <h3 className="character-sidebar__title">Passive Senses</h3>
        <div className="character-sidebar__senses">
          <div className="character-sidebar__sense">
            <span className="character-sidebar__sense-label">Perception</span>
            <span className="character-sidebar__sense-value">{passivePerception}</span>
          </div>
          <div className="character-sidebar__sense">
            <span className="character-sidebar__sense-label">Insight</span>
            <span className="character-sidebar__sense-value">{passiveInsight}</span>
          </div>
          <div className="character-sidebar__sense">
            <span className="character-sidebar__sense-label">Investigation</span>
            <span className="character-sidebar__sense-value">{passiveInvestigation}</span>
          </div>
        </div>
      </section>
      <section className="character-sidebar__block">
        <h3 className="character-sidebar__title">Proficiencies</h3>
        <div className="character-sidebar__profs">
          {character.proficiencies.armor.length > 0 && (
            <div className="character-sidebar__prof-line">
              <span className="character-sidebar__prof-label">Armor</span>
              <span className="character-sidebar__prof-list">{character.proficiencies.armor.join(', ')}</span>
            </div>
          )}
          {character.proficiencies.weapons.length > 0 && (
            <div className="character-sidebar__prof-line">
              <span className="character-sidebar__prof-label">Weapons</span>
              <span className="character-sidebar__prof-list">{character.proficiencies.weapons.join(', ')}</span>
            </div>
          )}
          {character.proficiencies.tools.length > 0 && (
            <div className="character-sidebar__prof-line">
              <span className="character-sidebar__prof-label">Tools</span>
              <span className="character-sidebar__prof-list">{character.proficiencies.tools.join(', ')}</span>
            </div>
          )}
          {character.proficiencies.languages.length > 0 && (
            <div className="character-sidebar__prof-line">
              <span className="character-sidebar__prof-label">Languages</span>
              <span className="character-sidebar__prof-list">{character.proficiencies.languages.join(', ')}</span>
            </div>
          )}
          {character.proficiencies.armor.length === 0 &&
            character.proficiencies.weapons.length === 0 &&
            character.proficiencies.tools.length === 0 &&
            character.proficiencies.languages.length === 0 && (
              <p className="character-sidebar__empty">None listed</p>
            )}
        </div>
      </section>
    </aside>
  );
}
