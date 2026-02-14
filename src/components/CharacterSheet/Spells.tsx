/**
 * Spells Component
 * Spell slots (only levels you have), spell list, and roll spell attack in one view
 */

import { useState } from 'react';
import type { Character } from '@/types/character';
import { DiceRoller } from '@/components/DiceRoller/DiceRoller';
import './Spells.css';

interface SpellsProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

export function Spells({ character, onUpdate }: SpellsProps): JSX.Element {
  const [animatingSlots, setAnimatingSlots] = useState<Set<string>>(new Set());
  const [expandedSpellId, setExpandedSpellId] = useState<string | null>(null);

  if (!character.spellcasting) {
    return (
      <div className="spells">
        <h3 className="spells__title">Spellcasting</h3>
        <p className="spells__no-spells">This character does not have spellcasting abilities.</p>
      </div>
    );
  }

  const { spellcasting } = character;

  // Only show slot levels that have any slots (no level 9 slot row for a level 4 character)
  const slotLevels = Object.entries(spellcasting.spellSlots)
    .map(([level, slots]) => ({ level: parseInt(level, 10), slots }))
    .filter(({ slots }) => slots.total > 0)
    .sort((a, b) => a.level - b.level);

  const handleSpellSlotUse = (level: number): void => {
    if (!character.spellcasting) return;
    const slots = character.spellcasting.spellSlots[level];
    if (slots.expended >= slots.total) return;
    const slotKey = `${level}-${slots.expended}`;
    setAnimatingSlots((prev) => new Set(prev).add(slotKey));
    const updated = {
      ...character,
      spellcasting: {
        ...character.spellcasting,
        spellSlots: {
          ...character.spellcasting.spellSlots,
          [level]: { ...slots, expended: slots.expended + 1 },
        },
      },
    };
    onUpdate(updated);
    setTimeout(() => setAnimatingSlots((prev) => { const n = new Set(prev); n.delete(slotKey); return n; }), 600);
  };

  const handleSpellSlotRestore = (level: number): void => {
    if (!character.spellcasting) return;
    const slots = character.spellcasting.spellSlots[level];
    if (slots.expended <= 0) return;
    const updated = {
      ...character,
      spellcasting: {
        ...character.spellcasting,
        spellSlots: {
          ...character.spellcasting.spellSlots,
          [level]: { ...slots, expended: slots.expended - 1 },
        },
      },
    };
    onUpdate(updated);
  };

  const saveDC = Number(spellcasting.saveDC);
  const attackBonusNum = Number(spellcasting.attackBonus);
  const attackBonus = Number.isFinite(attackBonusNum)
    ? (attackBonusNum >= 0 ? `+${attackBonusNum}` : String(attackBonusNum))
    : '—';
  const saveDCDisplay = Number.isFinite(saveDC) ? saveDC : '—';

  return (
    <div className="spells">
      <h3 className="spells__title">Spellcasting</h3>

      <div className="spells__header">
        <div className="spells__header-stat">
          <span className="spells__header-label">Spell Save DC</span>
          <span className="spells__header-value">{saveDCDisplay}</span>
        </div>
        <div className="spells__header-stat spells__header-stat--roll">
          <span className="spells__header-label">Spell Attack</span>
          <DiceRoller
            notation="d20"
            label="Spell attack"
            modifier={Number.isFinite(attackBonusNum) ? attackBonusNum : 0}
            characterName={character.name}
          />
          <span className="spells__header-value">{attackBonus}</span>
        </div>
      </div>

      <div className="spells__slots">
        <span className="spells__section-label">Slots </span>
        <div className="spells__slots-strip">
          {slotLevels.map(({ level, slots }) => {
            const levelNum = level;
            return (
              <div key={level} className="spells__slot-chip">
                <span className="spells__slot-label">L{level}</span>
                <div className="spells__slot-tracker">
                  {Array.from({ length: slots.total }).map((_, i) => {
                    const isExpended = i < slots.expended;
                    const slotKey = `${level}-${i}`;
                    const isAnimating = animatingSlots.has(slotKey);
                    return (
                      <button
                        key={i}
                        className={`spells__slot ${isExpended ? 'spells__slot--expended' : ''} ${isAnimating ? 'spells__slot--animating' : ''}`}
                        onClick={() => (isExpended ? handleSpellSlotRestore(levelNum) : handleSpellSlotUse(levelNum))}
                        type="button"
                        title={isExpended ? 'Restore slot' : 'Use slot'}
                        aria-label={isExpended ? `Restore level ${level} slot` : `Use level ${level} slot`}
                      >
                        {isExpended ? '●' : '○'}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="spells__lists">
        {spellcasting.cantrips.length > 0 && (
          <div className="spells__list-block">
            <span className="spells__section-label">Cantrips</span>
            <div className="spells__spell-list">
              {spellcasting.cantrips.map((spell) => (
                <div key={spell.id} className="spells__spell-entry">
                  <div className="spells__spell-row">
                    <span className="spells__spell-name">{spell.name}</span>
                    <DiceRoller notation="d20" label={`${spell.name}`} modifier={spellcasting.attackBonus} characterName={character.name} />
                    {expandedSpellId === spell.id ? (
                      <button type="button" className="spells__spell-toggle" onClick={() => setExpandedSpellId(null)} aria-label="Collapse description">−</button>
                    ) : (
                      <button type="button" className="spells__spell-toggle" onClick={() => setExpandedSpellId(spell.id)} aria-label="Show description">+</button>
                    )}
                  </div>
                  {expandedSpellId === spell.id && (
                    <div className="spells__spell-desc-panel">
                      {spell.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {spellcasting.spells.length > 0 && (
          <div className="spells__list-block">
            <span className="spells__section-label">Spells</span>
            <div className="spells__spell-list">
              {spellcasting.spells.map((spell) => (
                <div key={spell.id} className="spells__spell-entry">
                  <div className="spells__spell-row">
                    <span className="spells__spell-name">{spell.name} <span className="spells__spell-lvl">Lv.{spell.level}</span></span>
                    <DiceRoller notation="d20" label={`${spell.name}`} modifier={spellcasting.attackBonus} characterName={character.name} />
                    {expandedSpellId === spell.id ? (
                      <button type="button" className="spells__spell-toggle" onClick={() => setExpandedSpellId(null)} aria-label="Collapse description">−</button>
                    ) : (
                      <button type="button" className="spells__spell-toggle" onClick={() => setExpandedSpellId(spell.id)} aria-label="Show description">+</button>
                    )}
                  </div>
                  {expandedSpellId === spell.id && (
                    <div className="spells__spell-desc-panel">
                      {spell.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
