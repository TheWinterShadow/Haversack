/**
 * Command Center Layout
 * Everything at a glance: quick action bar + compact grid of all sections
 */

import type { LayoutProps } from '@/types/layout';
import './CommandCenterLayout.css';

export function CommandCenterLayout({ sections }: LayoutProps): JSX.Element {
  return (
    <div className="command-center">
      <div className="command-center__grid">
        <section className="command-center__cell command-center__cell--stats" aria-label="Stats & Skills">
          {sections.stats}
        </section>
        <section className="command-center__cell command-center__cell--combat" aria-label="Combat">
          {sections.combat}
        </section>
        <section className="command-center__cell command-center__cell--spells" aria-label="Spellcasting">
          {sections.spells}
        </section>
        <section className="command-center__cell command-center__cell--equipment" aria-label="Equipment">
          {sections.equipment}
        </section>
        <section className="command-center__cell command-center__cell--notes" aria-label="Campaign notes">
          {sections.notes}
        </section>
      </div>
    </div>
  );
}
