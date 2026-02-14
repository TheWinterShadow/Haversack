/**
 * Equipment Component
 * Card-based layout for armor, shield, weapons (with roll), currency, and inventory
 */

import type { Character } from '@/types/character';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './Equipment.css';

interface EquipmentProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

function getWeaponModifier(character: Character, weapon: { type: string }): number {
  const isRanged = weapon.type?.toLowerCase() === 'ranged';
  const dexMod = Math.floor((character.abilities.dexterity - 10) / 2);
  const strMod = Math.floor((character.abilities.strength - 10) / 2);
  return (isRanged ? dexMod : strMod) + character.proficiencyBonus;
}

export function Equipment({ character }: EquipmentProps): JSX.Element {
  return (
    <div className="equipment">
      <h3 className="equipment__title">Equipment</h3>

      <div className="equipment__cards">
        {character.armor && (
          <div className="equipment__card equipment__card--armor">
            <div className="equipment__card-icon" aria-hidden>🛡️</div>
            <div className="equipment__card-body">
              <div className="equipment__card-label">Armor</div>
              <div className="equipment__card-name">{character.armor.name}</div>
              <div className="equipment__card-stat">AC {character.armor.baseAC} {character.armor.type}</div>
            </div>
          </div>
        )}

        {character.shield && (
          <div className="equipment__card equipment__card--shield">
            <div className="equipment__card-icon" aria-hidden>🔰</div>
            <div className="equipment__card-body">
              <div className="equipment__card-label">Shield</div>
              <div className="equipment__card-name">{character.shield.name}</div>
              <div className="equipment__card-stat">+{character.shield.acBonus} AC</div>
            </div>
          </div>
        )}

        {character.weapons.map((weapon) => {
          const attackMod = getWeaponModifier(character, weapon);
          return (
            <div key={weapon.id} className="equipment__card equipment__card--weapon">
              <div className="equipment__card-icon" aria-hidden>{weapon.type === 'ranged' ? '🏹' : '⚔️'}</div>
              <div className="equipment__card-body">
                <div className="equipment__card-label">{weapon.type}</div>
                <div className="equipment__card-name">{weapon.name}</div>
                <div className="equipment__card-stat">{weapon.damage} {weapon.damageType}</div>
                <div className="equipment__card-action">
                  <DiceRoller
                    notation="d20"
                    label={`${weapon.name} attack`}
                    modifier={attackMod}
                    characterName={character.name}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="equipment__currency-card">
        <h4 className="equipment__section-label">Currency</h4>
        <div className="equipment__currency-grid">
          <div className="equipment__currency-chip"><span>CP</span> {character.coins.cp}</div>
          <div className="equipment__currency-chip"><span>SP</span> {character.coins.sp}</div>
          <div className="equipment__currency-chip"><span>EP</span> {character.coins.ep}</div>
          <div className="equipment__currency-chip equipment__currency-chip--gold"><span>GP</span> {character.coins.gp}</div>
          <div className="equipment__currency-chip"><span>PP</span> {character.coins.pp}</div>
        </div>
      </div>

      {character.equipment.length > 0 && (
        <>
          <h4 className="equipment__section-label">Inventory</h4>
          <div className="equipment__inventory-grid">
            {character.equipment.map((item) => (
              <div key={item.id} className="equipment__card equipment__card--item">
                <div className="equipment__card-body">
                  <div className="equipment__card-name">
                    {item.name}
                    {item.quantity > 1 && <span className="equipment__card-qty">×{item.quantity}</span>}
                  </div>
                  {item.weight != null && <div className="equipment__card-meta">{item.weight} lb</div>}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
