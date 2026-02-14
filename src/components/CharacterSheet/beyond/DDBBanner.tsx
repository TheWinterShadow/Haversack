/**
 * D&D Beyond style header: dark bar, character name, Manage, Share, Short Rest, Long Rest
 */

import type { Character } from '@/types/character';
import './DDBBanner.css';

interface DDBBannerProps {
  character: Character;
  onManage?: () => void;
  onShare?: () => void;
  onShortRest?: () => void;
  onLongRest?: () => void;
  onTools?: () => void;
}

export function DDBBanner({
  character,
  onManage,
  onShare,
  onShortRest,
  onLongRest,
  onTools,
}: DDBBannerProps): JSX.Element {
  const gender = character.appearance?.gender ?? '';
  const meta = [gender, character.species, character.class, character.level].filter(Boolean).join(' ');

  return (
    <header className="ddb-banner">
      <div className="ddb-banner__left">
        <div className="ddb-banner__portrait" aria-hidden />
        <div className="ddb-banner__identity">
          <h1 className="ddb-banner__name">{character.name}</h1>
          <p className="ddb-banner__meta">{meta}</p>
          <p className="ddb-banner__level">Level {character.level}</p>
        </div>
        <button
          type="button"
          className="ddb-banner__btn ddb-banner__btn--manage"
          onClick={() => onManage?.()}
          disabled={!onManage}
          title="Edit character / settings"
        >
          Manage
        </button>
      </div>
      <div className="ddb-banner__right">
        <button
          type="button"
          className="ddb-banner__action"
          onClick={() => onShare?.()}
          disabled={!onShare}
          title="Export character"
        >
          <span className="ddb-banner__action-icon" aria-hidden>⎘</span>
          <span>Share</span>
        </button>
        <button
          type="button"
          className="ddb-banner__action"
          onClick={() => onShortRest?.()}
          disabled={!onShortRest}
          title="Regain hit dice (half level rounded down)"
        >
          <span className="ddb-banner__action-icon" aria-hidden>⌁</span>
          <span>Short Rest</span>
        </button>
        <button
          type="button"
          className="ddb-banner__action"
          onClick={() => onLongRest?.()}
          disabled={!onLongRest}
          title="Restore HP, spell slots, and hit dice"
        >
          <span className="ddb-banner__action-icon" aria-hidden>☽</span>
          <span>Long Rest</span>
        </button>
        <button
          type="button"
          className="ddb-banner__icon-btn"
          aria-label="Tools"
          onClick={() => onTools?.()}
          disabled={!onTools}
          title="Open tools / settings"
        >
          <span aria-hidden>⚒</span>
        </button>
      </div>
    </header>
  );
}
