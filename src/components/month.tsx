import type { Holiday } from "../api/holidays";
import useMonth from "../hooks/use-month";
import Day from "./day";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Month = ({
  year,
  month,
  holidayByDate,
}: {
  year: number;
  month: number;
  holidayByDate: Record<string, Holiday>;
}) => {
  const { monthName, days } = useMonth({ year, month });

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-3">{monthName}</h2>
      <div className="grid grid-cols-7 text-center text-sm text-gray-500 mb-2">
        {weekDays.map((w, index) => (
          <div
            key={w}
            className={
              index === 0 || index === 6
                  ? "text-indigo-600 font-medium"
                  : undefined
            }
          >
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2 text-center">
        {days.map((day, index) => (
          <Day
            key={index}
            day={day}
            year={year}
            month={month}
            holiday={
              day
                ? holidayByDate[
                    `${year}-${String(month + 1).padStart(2, "0")}-${String(
                      day,
                    ).padStart(2, "0")}`
                  ]
                : undefined
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Month;
