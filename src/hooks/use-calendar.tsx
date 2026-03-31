import { useEffect, useState } from "react";
import {
    fetchHolidaysForYear,
    indexHolidaysByDate,
    type Holiday,
} from "../api/holidays";

type CalendarView = {
  year: number;
  startMonth: 0 | 4 | 8;
};

const quarterNames = ["First", "Second", "Third"] as const;

const useCalendar = () => {
  const [view, setView] = useState<CalendarView>(() => ({
    year: new Date().getFullYear(),
    startMonth: 0,
  }));
  const [holidayByDate, setHolidayByDate] = useState<Record<string, Holiday>>(
    {},
  );
  const [holidayLoadError, setHolidayLoadError] = useState(false);

  const quarterIndex = Math.floor(view.startMonth / 4);
  const quarterName = quarterNames[quarterIndex] ?? `Q${quarterIndex + 1}`;
  const months = Array.from({ length: 4 }, (_, i) => view.startMonth + i);

  useEffect(() => {
    let cancelled = false;

    fetchHolidaysForYear(view.year)
      .then((holidays) => {
        if (cancelled) return;
        setHolidayByDate(indexHolidaysByDate(holidays));
        setHolidayLoadError(false);
      })
      .catch(() => {
        if (cancelled) return;
        setHolidayByDate({});
        setHolidayLoadError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [view.year]);

  const goPrevQuarter = () => {
    setView((v) => {
      if (v.startMonth === 0) return { year: v.year - 1, startMonth: 8 };
      return {
        ...v,
        startMonth: (v.startMonth - 4) as CalendarView["startMonth"],
      };
    });
  };

  const goNextQuarter = () => {
    setView((v) => {
      if (v.startMonth === 8) return { year: v.year + 1, startMonth: 0 };
      return {
        ...v,
        startMonth: (v.startMonth + 4) as CalendarView["startMonth"],
      };
    });
  };

  return {
    view,
    quarterName,
    months,
    holidayByDate,
    holidayLoadError,
    goPrevQuarter,
    goNextQuarter,
  };
};

export default useCalendar;
