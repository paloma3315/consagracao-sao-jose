export const MONTHS = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
] as const;

export const MONTHS_SHORT = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
] as const;

export const WEEKDAYS = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
] as const;

export const WEEKDAYS_SHORT = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'] as const;

export type DateKey = string;

export function isValidDateKey(value: string | null | undefined): value is DateKey {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function toKey(date: Date): DateKey {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function fromKey(key: DateKey): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

export function todayKey(): DateKey {
  return toKey(new Date());
}

export function addDays(key: DateKey, days: number): DateKey {
  const date = fromKey(key);
  date.setDate(date.getDate() + days);
  return toKey(date);
}

export function diffDays(from: DateKey, to: DateKey): number {
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  return Math.round(
    (Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000,
  );
}

export function dayOfMonth(key: DateKey): number {
  return Number(key.slice(8, 10));
}

export function monthOf(key: DateKey): number {
  return Number(key.slice(5, 7));
}

export function yearOf(key: DateKey): number {
  return Number(key.slice(0, 4));
}

export function weekdayOf(key: DateKey): number {
  return fromKey(key).getDay();
}

export function formatLong(key: DateKey): string {
  return `${dayOfMonth(key)} de ${MONTHS[monthOf(key) - 1]} de ${yearOf(key)}`;
}

export function formatShort(key: DateKey): string {
  return `${dayOfMonth(key)} ${MONTHS_SHORT[monthOf(key) - 1]}`;
}

export function formatShortWithYear(key: DateKey): string {
  return `${dayOfMonth(key)} ${MONTHS_SHORT[monthOf(key) - 1]} ${yearOf(key)}`;
}

export function formatMonthYear(year: number, monthIndex: number): string {
  return `${MONTHS[monthIndex]} de ${year}`;
}

export function formatLongWithWeekday(key: DateKey): string {
  return `${WEEKDAYS[weekdayOf(key)]}, ${formatLong(key)}`;
}

export function formatRange(start: DateKey, end: DateKey): string {
  const sameMonth = monthOf(start) === monthOf(end) && yearOf(start) === yearOf(end);
  const sameYear = yearOf(start) === yearOf(end);
  if (sameMonth) {
    return `${dayOfMonth(start)} a ${dayOfMonth(end)} de ${MONTHS[monthOf(end) - 1]} de ${yearOf(end)}`;
  }
  if (sameYear) {
    return `${formatShort(start)} a ${formatShort(end)} de ${yearOf(end)}`;
  }
  return `${formatShortWithYear(start)} a ${formatShortWithYear(end)}`;
}

export function nextOccurrence(month: number, day: number, afterKey = todayKey()): DateKey {
  const afterYear = yearOf(afterKey);
  const thisYear = `${afterYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return diffDays(afterKey, thisYear) >= 0
    ? thisYear
    : `${afterYear + 1}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function nextDaysFromToday(days: number): DateKey {
  return addDays(todayKey(), days);
}

/** O 33º dia é o próprio dia da consagração: início = data - 32 dias. */
export function startDateFor(consecrationKey: DateKey): DateKey {
  return addDays(consecrationKey, -32);
}

export function dayDate(startKey: DateKey, day: number): DateKey {
  return addDays(startKey, day - 1);
}

/** Solenidade da Sagrada Família: domingo dentro da oitava do Natal. */
export function holyFamilyDate(year: number): DateKey {
  const christmas = `${year}-12-25`;
  const dow = weekdayOf(christmas);
  let offset = (7 - dow) % 7;
  if (offset === 0) offset = 7;
  const sunday = addDays(christmas, offset);
  if (sunday.endsWith('-01-01')) return `${year}-12-30`;
  return sunday;
}

export function nextHolyFamily(afterKey = todayKey()): DateKey {
  const year = yearOf(afterKey);
  const thisYear = holyFamilyDate(year);
  if (diffDays(afterKey, thisYear) >= 0) return thisYear;
  return holyFamilyDate(year + 1);
}

export type SuggestedDate = {
  key: DateKey;
  title: string;
  note: string;
};

export function suggestedDates(afterKey = todayKey()): SuggestedDate[] {
  const march = nextOccurrence(3, 19, afterKey);
  const may = nextOccurrence(5, 1, afterKey);
  const january = nextOccurrence(1, 23, afterKey);
  const holyFamily = nextHolyFamily(afterKey);
  const in33Days = nextDaysFromToday(32);
  return [
    {
      key: in33Days,
      title: 'Daqui a 33 dias',
      note: 'Comece hoje e caminhe sem pressa.',
    },
    {
      key: march,
      title: '19 de março',
      note: 'Solenidade de São José',
    },
    {
      key: may,
      title: '1º de maio',
      note: 'São José Operário',
    },
    {
      key: holyFamily,
      title: 'Sagrada Família',
      note: 'Domingo dentro da oitava do Natal',
    },
    {
      key: january,
      title: '23 de janeiro',
      note: 'Esponsais de Maria e José (tradição)',
    },
  ];
}

export type CalendarCell = {
  key: DateKey | null;
  day: number | null;
};

export function getMonthMatrix(year: number, monthIndex: number): CalendarCell[] {
  const first = new Date(year, monthIndex, 1, 12);
  const daysInMonth = new Date(year, monthIndex + 1, 0, 12).getDate();
  const leading = first.getDay();
  const cells: CalendarCell[] = [];
  for (let i = 0; i < leading; i += 1) {
    cells.push({ key: null, day: null });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const key = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({ key, day });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ key: null, day: null });
  }
  return cells;
}

export function shiftMonth(year: number, monthIndex: number, delta: number) {
  const date = new Date(year, monthIndex + delta, 1, 12);
  return { year: date.getFullYear(), monthIndex: date.getMonth() };
}

export function daysUntil(key: DateKey): number {
  return diffDays(todayKey(), key);
}

export function humanDaysUntil(key: DateKey): string {
  const days = daysUntil(key);
  if (days === 0) return 'é hoje';
  if (days === 1) return 'é amanhã';
  if (days > 1) return `faltam ${days} dias`;
  if (days === -1) return 'foi ontem';
  return `há ${Math.abs(days)} dias`;
}

export const PHASES = [
  { from: 1, to: 7, label: 'Acolher o chamado', short: 'Conhecer o pai' },
  { from: 8, to: 14, label: 'Contemplar os mistérios', short: 'Os mistérios' },
  { from: 15, to: 21, label: 'Aprender as virtudes', short: 'As virtudes' },
  { from: 22, to: 28, label: 'Viver a missão', short: 'A missão' },
  { from: 29, to: 33, label: 'Preparar a entrega', short: 'A entrega' },
] as const;

export function phaseForDay(day: number) {
  return PHASES.find((phase) => day >= phase.from && day <= phase.to) ?? PHASES[0];
}
