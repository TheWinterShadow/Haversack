/**
 * Character Sheet Component
 * Main component that uses selected layout and displays character data
 */

import { useState, useEffect } from 'react';
import type { Character } from '@/types/character';
import { useLayout } from '@/layouts/LayoutProvider';
import { getCharacterCalculator } from '@/services/calculator/CharacterCalculator';
import { AbilityScores } from './AbilityScores';
import { CombatStats } from './CombatStats';
import { Spells } from './Spells';
import { Equipment } from './Equipment';
import { Skills } from './Skills';
import { QuickActions } from './QuickActions';
import { CampaignEvents } from '../CampaignEvents/EventList';
import { CharacterBanner } from './CharacterBanner';
import { CharacterSidebar } from './CharacterSidebar';
import { FeaturesTraits } from './FeaturesTraits';
import { DDBBanner } from './beyond/DDBBanner';
import { DDBAbilityRow } from './beyond/DDBAbilityRow';
import { DDBCombatRow } from './beyond/DDBCombatRow';
import { DDBLeftColumn } from './beyond/DDBLeftColumn';
import { DDBSkills } from './beyond/DDBSkills';
import { DDBActionsTab } from './beyond/DDBActionsTab';
import { DDBBackgroundTab } from './beyond/DDBBackgroundTab';
import './CharacterSheet.css';

interface CharacterSheetProps {
  character: Character;
  onUpdate?: (character: Character) => void;
  /** Called when user clicks Share in D&D Beyond layout; e.g. export character JSON */
  onShare?: (character: Character) => void;
  /** Called when user clicks Manage in D&D Beyond layout; e.g. open settings */
  onManage?: () => void;
  /** Called when user clicks Manage Custom in Actions tab; e.g. open import/export */
  onManageCustom?: () => void;
}

/**
 * CharacterSheet component
 * Main character sheet that uses the selected layout
 */
export function CharacterSheet({ character, onUpdate, onShare, onManage, onManageCustom }: CharacterSheetProps): JSX.Element {
  const { layout } = useLayout();
  const LayoutComponent = layout.component;
  const [localCharacter, setLocalCharacter] = useState<Character>(character);
  const calculator = getCharacterCalculator();

  // Sync from parent when character changes (e.g. after import or switch)
  useEffect(() => {
    setLocalCharacter(calculator.recalculateCharacter(character));
  }, [character.id]);

  // Recalculate derived stats when relevant fields change
  useEffect(() => {
    const updated = calculator.recalculateCharacter(localCharacter);
    setLocalCharacter(updated);
    if (onUpdate) {
      onUpdate(updated);
    }
  }, [localCharacter.level, localCharacter.abilities, localCharacter.armor, localCharacter.shield]);

  const handleCharacterUpdate = (updated: Character): void => {
    setLocalCharacter(updated);
    if (onUpdate) {
      onUpdate(updated);
    }
  };

  const handleLongRest = (): void => {
    const c = localCharacter;
    const updated: Character = {
      ...c,
      hitPoints: { ...c.hitPoints, current: c.hitPoints.max, temporary: undefined },
      hitDice: { ...c.hitDice, current: c.hitDice.max },
      spellcasting: c.spellcasting
        ? {
            ...c.spellcasting,
            spellSlots: Object.fromEntries(
              Object.entries(c.spellcasting.spellSlots).map(([level, slot]) => [
                level,
                { ...slot, expended: 0 },
              ])
            ),
          }
        : undefined,
    };
    handleCharacterUpdate(updated);
  };

  const handleShortRest = (): void => {
    const c = localCharacter;
    const regained = Math.floor(c.level / 2);
    const updated: Character = {
      ...c,
      hitDice: {
        ...c.hitDice,
        current: Math.min(c.hitDice.max, c.hitDice.current + regained),
      },
    };
    handleCharacterUpdate(updated);
  };

  const isBeyond = layout.name === 'beyond';

  return (
    <div className="character-sheet">
      {!isBeyond && (
        <div className="character-sheet__quick-actions">
          <QuickActions character={localCharacter} onUpdate={handleCharacterUpdate} />
        </div>
      )}
      <LayoutComponent
        sections={{
          banner: isBeyond ? (
            <DDBBanner
              character={localCharacter}
              onManage={onManage}
              onShare={onShare ? () => onShare(localCharacter) : undefined}
              onShortRest={handleShortRest}
              onLongRest={handleLongRest}
              onTools={onManage}
            />
          ) : (
            <CharacterBanner character={localCharacter} />
          ),
          sidebar: <CharacterSidebar character={localCharacter} onUpdate={handleCharacterUpdate} />,
          features: <FeaturesTraits character={localCharacter} onUpdate={handleCharacterUpdate} />,
          abilityRow: isBeyond ? <DDBAbilityRow character={localCharacter} /> : undefined,
          combatRow: isBeyond ? (
            <DDBCombatRow character={localCharacter} onUpdate={handleCharacterUpdate} />
          ) : undefined,
          leftColumn: isBeyond ? (
            <DDBLeftColumn character={localCharacter} onUpdate={handleCharacterUpdate} />
          ) : undefined,
          skills: isBeyond ? (
            <DDBSkills character={localCharacter} onUpdate={handleCharacterUpdate} />
          ) : undefined,
          actions: isBeyond ? (
            <DDBActionsTab
              character={localCharacter}
              onManageCustom={onManageCustom}
            />
          ) : undefined,
          background: isBeyond ? <DDBBackgroundTab character={localCharacter} /> : undefined,
          extras: isBeyond ? <div className="ddb-extras-placeholder">Extras</div> : undefined,
          stats: (
            <div className="character-sheet__stats">
              <AbilityScores character={localCharacter} onUpdate={handleCharacterUpdate} />
              <Skills character={localCharacter} onUpdate={handleCharacterUpdate} />
            </div>
          ),
          combat: <CombatStats character={localCharacter} onUpdate={handleCharacterUpdate} />,
          spells: <Spells character={localCharacter} onUpdate={handleCharacterUpdate} />,
          equipment: <Equipment character={localCharacter} onUpdate={handleCharacterUpdate} />,
          notes: <CampaignEvents />,
        }}
      />
    </div>
  );
}
