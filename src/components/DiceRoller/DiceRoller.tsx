/**
 * Dice Roller Component
 * Provides dice rolling functionality with visual feedback
 */

import { useState } from 'react';
import { getDiceService } from '@/services/dice/diceService';
import type { RollResult } from '@/types/dice';
import './DiceRoller.css';

interface DiceRollerProps {
  notation: string;
  label?: string;
  modifier?: number;
  advantage?: boolean;
  disadvantage?: boolean;
  characterName?: string;
  onRoll?: (result: RollResult) => void;
}

/**
 * DiceRoller component
 * Button that rolls dice and displays results
 */
export function DiceRoller({
  notation,
  label,
  modifier,
  advantage,
  disadvantage,
  characterName,
  onRoll,
}: DiceRollerProps): JSX.Element {
  const [lastResult, setLastResult] = useState<RollResult | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const diceService = getDiceService();

  const handleRoll = async (): Promise<void> => {
    setIsRolling(true);
    // Add a minimum delay for animation visibility (at least 500ms)
    const animationDelay = new Promise((resolve) => setTimeout(resolve, 500));
    
    try {
      const [result] = await Promise.all([
        diceService.roll(notation, {
          modifier,
          advantage,
          disadvantage,
          characterName,
        }),
        animationDelay,
      ]);
      
      setLastResult(result);
      if (onRoll) {
        onRoll(result);
      }
    } catch (error) {
      console.error('Dice roll error:', error);
    } finally {
      setIsRolling(false);
    }
  };

  const displayLabel = label || notation;

  return (
    <div className="dice-roller">
      <button
        className={`dice-roller__button ${isRolling ? 'dice-roller__button--rolling' : ''}`}
        onClick={handleRoll}
        disabled={isRolling}
        type="button"
      >
        {isRolling ? 'Rolling...' : `Roll ${displayLabel}`}
      </button>
      {lastResult && (
        <div className="dice-roller__result">
          <div className="dice-roller__result-rolls">
            {lastResult.rolls.map((roll, i) => (
              <span key={i} className="dice-roller__die">
                {roll}
              </span>
            ))}
          </div>
          {lastResult.modifier !== 0 && (
            <div className="dice-roller__result-modifier">
              {lastResult.modifier >= 0 ? '+' : ''}
              {lastResult.modifier}
            </div>
          )}
          <div className="dice-roller__result-total">= {lastResult.total}</div>
        </div>
      )}
    </div>
  );
}
