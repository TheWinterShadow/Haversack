/**
 * Features & Traits - Class features, species traits, feats (D&D Beyond style)
 */

import type { Character } from '@/types/character';
import './FeaturesTraits.css';

interface FeaturesTraitsProps {
  character: Character;
  onUpdate: (character: Character) => void;
}

export function FeaturesTraits({ character }: FeaturesTraitsProps): JSX.Element {
  const hasFeatures = character.classFeatures.length > 0;
  const hasTraits = character.speciesTraits.length > 0;
  const hasFeats = character.feats.length > 0;

  if (!hasFeatures && !hasTraits && !hasFeats) {
    return (
      <div className="features-traits">
        <h3 className="features-traits__title">Features & Traits</h3>
        <p className="features-traits__empty">No features or traits recorded.</p>
      </div>
    );
  }

  return (
    <div className="features-traits">
      <h3 className="features-traits__title">Features & Traits</h3>
      {hasFeatures && (
        <section className="features-traits__section">
          <h4 className="features-traits__section-title">Class Features</h4>
          <ul className="features-traits__list">
            {character.classFeatures.map((f) => (
              <li key={f.id} className="features-traits__item">
                <strong className="features-traits__name">{f.name}</strong>
                <p className="features-traits__desc">{f.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {hasTraits && (
        <section className="features-traits__section">
          <h4 className="features-traits__section-title">Species Traits</h4>
          <ul className="features-traits__list">
            {character.speciesTraits.map((f) => (
              <li key={f.id} className="features-traits__item">
                <strong className="features-traits__name">{f.name}</strong>
                <p className="features-traits__desc">{f.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {hasFeats && (
        <section className="features-traits__section">
          <h4 className="features-traits__section-title">Feats</h4>
          <ul className="features-traits__list">
            {character.feats.map((f) => (
              <li key={f.id} className="features-traits__item">
                <strong className="features-traits__name">{f.name}</strong>
                <p className="features-traits__desc">{f.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
