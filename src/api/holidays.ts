export type Holiday = {
  date: string;
  name: string;
};

type YearHolidays = {
  year: number;
  dates: Holiday[];
};

type HolidaysApiResponse = {
  holidays: YearHolidays[];
};

let cachedHolidays: HolidaysApiResponse | null = null;

export async function fetchAllHolidays(): Promise<HolidaysApiResponse> {
  if (!cachedHolidays) {
    const res = await fetch("/holidays.json", { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`Failed to load holidays: ${res.status}`);
    cachedHolidays = (await res.json()) as HolidaysApiResponse;
  }
  return cachedHolidays;
}

export async function fetchHolidaysForYear(year: number): Promise<Holiday[]> {
  const all = await fetchAllHolidays();
  return all.holidays.find(h => h.year === year)?.dates ?? [];
}

export const indexHolidaysByDate = (holidays: Holiday[]): Record<string, Holiday> =>
  Object.fromEntries(holidays.map(h => [h.date, h]));