import { useEffect, useRef } from 'react';
import type { City } from '../cities/types';
import { ClockFace } from '../faces/ClockFace';
import { useAppState } from '../state/AppStateProvider';
import type { CardEntry } from '../state/types';
import { useTime } from '../time/TimeProvider';
import { ClockInfo } from './ClockInfo';
import { buildClockView } from './clockView';

type Props = {
  city: City;
  entry: CardEntry;
  homeZone: string;
  isHome: boolean;
  onClose(): void;
};

export function ClockModal({ city, entry, homeZone, isHome, onClose }: Props) {
  const { state } = useAppState();
  const { instant } = useTime();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const view = buildClockView(city, entry, homeZone, instant, state.settings);

  return (
    <dialog
      ref={ref}
      className={`clock-modal${view.night ? ' clock-modal--night' : ''}`}
      aria-label={`${city.name} enlarged clock`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="clock-modal__body">
        <div className="clock-modal__top">
          {isHome && (
            <span className="card__you">
              <span aria-hidden="true">📍</span>
              <span>You</span>
            </span>
          )}
          <span className="card__spacer" />
          <button type="button" className="icon-btn" aria-label={`Close ${city.name} clock`} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="clock-modal__face">
          <ClockFace
            dt={view.dt}
            hour12={view.hour12}
            night={view.night}
            style={view.style}
            offsetLabel={view.offset}
            label={view.label}
            size={260}
            large
          />
        </div>

        <ClockInfo city={city} entry={entry} isHome={isHome} view={view} />
      </div>
    </dialog>
  );
}
