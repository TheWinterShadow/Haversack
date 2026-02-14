/**
 * D&D Beyond style Background tab: Alignment, characteristics, personality
 */

import type { Character } from '@/types/character';
import './DDBBackgroundTab.css';

interface DDBBackgroundTabProps {
  character: Character;
}

export function DDBBackgroundTab({ character }: DDBBackgroundTabProps): JSX.Element {
  const a = character.appearance ?? {};
  const rows = [
    { label: 'Alignment', value: character.alignment },
    { label: 'Gender', value: a.gender },
    { label: 'Eyes', value: a.eyes },
    { label: 'Size', value: 'Medium' },
    { label: 'Height', value: a.height },
    { label: 'Faith', value: '' },
    { label: 'Hair', value: a.hair },
    { label: 'Skin', value: a.skin },
    { label: 'Age', value: a.age != null ? String(a.age) : '' },
    { label: 'Weight', value: a.weight != null ? `${a.weight} lb` : '' },
  ].filter((r) => r.value);

  return (
    <div className="ddb-background-tab">
      <section className="ddb-background-tab__section">
        <h4 className="ddb-background-tab__title">Characteristics</h4>
        <dl className="ddb-background-tab__dl">
          {rows.map(({ label, value }) => (
            <div key={label} className="ddb-background-tab__row">
              <dt className="ddb-background-tab__dt">{label}</dt>
              <dd className="ddb-background-tab__dd">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      {character.backstory && (
        <section className="ddb-background-tab__section">
          <h4 className="ddb-background-tab__title">Backstory</h4>
          <p className="ddb-background-tab__text">{character.backstory}</p>
        </section>
      )}
      {character.personalityTraits?.length ? (
        <section className="ddb-background-tab__section">
          <h4 className="ddb-background-tab__title">Personality Traits</h4>
          <ul className="ddb-background-tab__list">
            {character.personalityTraits.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
