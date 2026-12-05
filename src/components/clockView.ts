import type { City } from '../cities/types';
import { isNight, statusAt } from '../hours/status';
import { effectiveHours, effectiveStyle, type CardEntry, type Settings } from '../state/types';
import { resolveHour12 } from '../time/hour12';
import { dayRelation, dstChange, offsetDiffLabel, zoned } from '../time/zoned';

export const RELATION_LABEL = { tomorrow: 'Tomorrow', yesterday: 'Yesterday', same: '' } as const;

export function buildClockView(city: City, entry: CardEntry, homeZone: string, instant: number, settings: Settings) {
  const hour12 = resolveHour12(settings.hour12);
  const dt = zoned(city.zone, instant);
  const status = statusAt(dt, effectiveHours(entry, settings));
  const night = isNight(status);
  const offset = offsetDiffLabel(homeZone, city.zone, instant);
  const relation = dayRelation(homeZone, city.zone, instant);
  const dst = dstChange(city.zone, instant);
  const timeText = dt.toFormat(hour12 ? 'h:mm a' : 'HH:mm');
  const place = [city.province !== city.name ? city.province : '', city.country].filter(Boolean).join(', ');
  const style = effectiveStyle(entry, settings);
  const label = `${city.name}, ${timeText} ${dt.toFormat('cccc')}`;

  return { hour12, dt, status, night, offset, relation, dst, timeText, place, style, label };
}

export type ClockView = ReturnType<typeof buildClockView>;
