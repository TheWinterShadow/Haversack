/**
 * D&D Beyond style Actions tab: Attacks list + Actions in Combat
 */

import type { Character } from '@/types/character';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './DDBActionsTab.css';

const COMBAT_ACTIONS = [
  'Attack', 'Dash', 'Disengage', 'Dodge', 'Grapple', 'Help', 'Hide', 'Improvise',
  'Influence', 'Magic', 'Ready', 'Search', 'Shove', 'Study', 'Utilize',
];

interface DDBActionsTabProps {
  character: Character;
  onManageCustom?: () => void;
}

export function DDBActionsTab({ character, onManageCustom }: DDBActionsTabProps): JSX.Element {
  return (
    <div className="ddb-actions-tab">
      <div className="ddb-actions-tab__section">
        <div className="ddb-actions-tab__section-head">
          <h4 className="ddb-actions-tab__title">Actions • Attacks per Action: 1</h4>
          <button
            type="button"
            className="ddb-actions-tab__manage"
            onClick={() => onManageCustom?.()}
            disabled={!onManageCustom}
            title="Import/export character to add or edit attacks"
          >
            Manage Custom
          </button>
        </div>
        <ul className="ddb-actions-tab__attacks">
          {character.weapons.map((w) => (
            <li key={w.id} className="ddb-actions-tab__attack">
              <span className="ddb-actions-tab__attack-icon" aria-hidden>⚔</span>
              <div className="ddb-actions-tab__attack-body">
                <span className="ddb-actions-tab__attack-name">
                  {w.name} ({w.type?.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} Weapon)
                </span>
                <span className="ddb-actions-tab__attack-range">
                  {w.type?.toLowerCase() === 'ranged' ? '80 (320)' : '5 ft. Reach'}
                </span>
                <span className="ddb-actions-tab__attack-hit">
                  Hit/DC {w.attackBonus != null ? (w.attackBonus >= 0 ? `+${w.attackBonus}` : w.attackBonus) : '—'}
                </span>
                <span className="ddb-actions-tab__attack-damage">{w.damage} {w.damageType}</span>
                <span className="ddb-actions-tab__attack-notes">
                  {w.properties?.length ? w.properties.join(', ') : '—'}
                </span>
              </div>
              <DiceRoller
                notation="d20"
                label={`${w.name} attack`}
                modifier={w.attackBonus ?? character.proficiencyBonus}
                characterName={character.name}
              />
            </li>
          ))}
          {character.weapons.length === 0 && (
            <li className="ddb-actions-tab__empty">No attacks added.</li>
          )}
        </ul>
      </div>
      <div className="ddb-actions-tab__section">
        <h4 className="ddb-actions-tab__title">Actions in Combat</h4>
        <p className="ddb-actions-tab__combat-list">
          {COMBAT_ACTIONS.join(', ')}
        </p>
      </div>
    </div>
  );
}
