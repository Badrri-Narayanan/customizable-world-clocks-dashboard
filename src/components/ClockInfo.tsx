import type { City } from '../cities/types';
import { STATUS_LABEL } from '../hours/status';
import type { CardEntry } from '../state/types';
import { dstNoticeText } from '../time/zoned';
import { RELATION_LABEL, type ClockView } from './clockView';

type Props = {
  city: City;
  entry: CardEntry;
  isHome: boolean;
  view: ClockView;
};

export function ClockInfo({ city, entry, isHome, view }: Props) {
  const { dt, status, offset, relation, dst, timeText, place } = view;
  return (
    <>
      <h2 className="card__city">{city.name}</h2>
      <p className="card__place">{place}</p>
      <p className="card__meta">
        <span className="card__time">{timeText}</span>
        <span aria-hidden="true"> · </span>
        <span>{dt.toFormat('ccc')}</span>
        {relation !== 'same' && (
          <>
            {' '}
            <span className="card__relation">{RELATION_LABEL[relation]}</span>
          </>
        )}
        {!isHome && (
          <>
            <span aria-hidden="true"> · </span>
            <span>{offset}</span>
          </>
        )}
      </p>
      <p className="card__badges">
        <span className={`badge badge--${status}`}>{STATUS_LABEL[status]}</span>
        {entry.hours && <span className="badge badge--custom">custom hours</span>}
      </p>
      {dst && (
        <p className="card__dst">
          <span aria-hidden="true">⟲ </span>
          <span>{dstNoticeText(dst)}</span>
        </p>
      )}
    </>
  );
}
