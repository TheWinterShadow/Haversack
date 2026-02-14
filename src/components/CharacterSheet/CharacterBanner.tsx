/**
 * Character Banner - Name, race, class, level (D&D Beyond style header)
 */

import type { Character } from '@/types/character';
import './CharacterBanner.css';

interface CharacterBannerProps {
  character: Character;
}

export function CharacterBanner({ character }: CharacterBannerProps): JSX.Element {
  return (
    <header className="character-banner">
      <div className="character-banner__identity">
        <h1 className="character-banner__name">{character.name}</h1>
        <p className="character-banner__meta">
          {character.species} · {character.class} · Level {character.level}
        </p>
      </div>
      <div className="character-banner__actions">
        <span className="character-banner__alignment">{character.alignment}</span>
      </div>
    </header>
  );
}
