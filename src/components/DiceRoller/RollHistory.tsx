/**
 * Roll History Component
 * Displays recent dice roll results
 */

import type { RollResult } from '@/types/dice';
import './RollHistory.css';

interface RollHistoryProps {
  rolls: RollResult[];
  maxItems?: number;
}

/**
 * RollHistory component
 * Displays a list of recent dice rolls
 */
export function RollHistory({ rolls, maxItems = 10 }: RollHistoryProps): JSX.Element {
  const displayRolls = rolls.slice(-maxItems).reverse();

  if (displayRolls.length === 0) {
    return (
      <div className="roll-history">
        <h4 className="roll-history__title">Roll History</h4>
        <p className="roll-history__empty">No rolls yet</p>
      </div>
    );
  }

  return (
    <div className="roll-history">
      <h4 className="roll-history__title">Roll History</h4>
      <div className="roll-history__list">
        {displayRolls.map((roll, index) => (
          <div key={index} className="roll-history__item">
            <div className="roll-history__notation">{roll.notation}</div>
            <div className="roll-history__details">
              {roll.rolls.length > 0 && (
                <span className="roll-history__rolls">
                  [{roll.rolls.join(', ')}]
                </span>
              )}
              {roll.modifier !== 0 && (
                <span className="roll-history__modifier">
                  {roll.modifier >= 0 ? '+' : ''}
                  {roll.modifier}
                </span>
              )}
              <span className="roll-history__total">= {roll.total}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
