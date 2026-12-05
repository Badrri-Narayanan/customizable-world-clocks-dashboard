import { useCallback, useState, type HTMLAttributes, type MouseEvent } from 'react';
import type { City } from '../cities/types';
import { ClockFace } from '../faces/ClockFace';
import { useAppState } from '../state/AppStateProvider';
import type { CardEntry } from '../state/types';
import { useTime } from '../time/TimeProvider';
import { CardMenu } from './CardMenu';
import { ClockInfo } from './ClockInfo';
import { buildClockView } from './clockView';

type Props = {
  city: City;
  entry: CardEntry;
  homeZone: string;
  isHome: boolean;
  dragHandleProps?: HTMLAttributes<HTMLButtonElement>;
  onEnlarge?: () => void;
};

export function ClockCard({ city, entry, homeZone, isHome, dragHandleProps, onEnlarge }: Props) {
  const { state, dispatch } = useAppState();
  const { instant } = useTime();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const view = buildClockView(city, entry, homeZone, instant, state.settings);

  const handleCardClick = (e: MouseEvent<HTMLElement>) => {
    if (!onEnlarge || menuOpen) return;
    if ((e.target as HTMLElement).closest('button, a, input, select, .card-menu')) return;
    onEnlarge();
  };

  return (
    <article
      className={`card${view.night ? ' card--night' : ''}${onEnlarge ? ' card--clickable' : ''}`}
      aria-label={city.name}
      onClick={handleCardClick}
    >
      <div className="card__top">
        {dragHandleProps ? (
          <button type="button" className="icon-btn card__drag" aria-label={`Reorder ${city.name}`} {...dragHandleProps}>
            ⠿
          </button>
        ) : (
          <span />
        )}
        {isHome && (
          <span className="card__you">
            <span aria-hidden="true">📍</span>
            <span>You</span>
          </span>
        )}
        <span className="card__spacer" />
        {onEnlarge && (
          <button
            type="button"
            className="icon-btn"
            aria-label={`Enlarge ${city.name} clock`}
            title="Enlarge clock"
            onClick={onEnlarge}
          >
            ⤢
          </button>
        )}
        <button
          type="button"
          className="icon-btn"
          aria-label={`Options for ${city.name}`}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          ⋯
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label={`Remove ${city.name}`}
          onClick={() => dispatch({ type: 'remove', id: city.id })}
        >
          ✕
        </button>
      </div>
      {menuOpen && <CardMenu city={city} entry={entry} isHome={isHome} onClose={closeMenu} />}

      <div className="card__face">
        <ClockFace
          dt={view.dt}
          hour12={view.hour12}
          night={view.night}
          style={view.style}
          offsetLabel={view.offset}
          label={view.label}
          size={150}
        />
      </div>

      <ClockInfo city={city} entry={entry} isHome={isHome} view={view} />
    </article>
  );
}
