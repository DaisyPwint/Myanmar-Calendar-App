import useCalendar from "../hooks/use-calendar";
import Month from "./month";

const Calendar = () => {
  const {
    view,
    quarterName,
    months,
    holidayByDate,
    holidayLoadError,
    goPrevQuarter,
    goNextQuarter,
  } = useCalendar();

  return (
    <>
      <h1 className="text-2xl font-bold mb-4 text-slate-800">
        Myanmar Calendar {view.year}
      </h1>
      <div className="flex justify-between mb-4 items-center">
        <span className="text-xl font-semibold text-slate-600 mb-4 mt-2">
          {quarterName} Quarter
        </span>
        <div className="flex gap-2">
          <button
            className="px-3 py-1 border border-gray-200 rounded-md"
            onClick={goPrevQuarter}
            type="button"
          >
            Prev
          </button>
          <button
            className="px-3 py-1 border border-gray-200 rounded-md"
            onClick={goNextQuarter}
            type="button"
          >
            Next
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 mb-4">
        <div className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span>Holiday</span>
        </div>
        <div className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
          <span>Weekend</span>
        </div>
        <div className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-white ring-2 ring-blue-500 ring-inset" />
          <span>Today</span>
        </div>
      </div>
      {holidayLoadError && (
        <div className="text-sm text-red-600 mb-3">
          Failed to load holidays.
        </div>
      )}
      <div className="grid md:grid-cols-4 grid-cols-1 gap-5 text-slate-950">
        {months.map((month) => (
          <Month
            key={`${view.year}-${month}`}
            year={view.year}
            month={month}
            holidayByDate={holidayByDate}
          />
        ))}
      </div>
    </>
  );
};

export default Calendar;
