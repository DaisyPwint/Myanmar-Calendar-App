import { useState } from "react";
import type { Holiday } from "../api/holidays";

const Day = ({
  day,
  year,
  month,
  holiday,
}: {
  day: number | null;
  year: number;
  month: number;
  holiday?: Holiday;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const today = new Date();
  const weekDay = day ? new Date(year, month, day).getDay() : null;
  const isSunday = weekDay === 0;
  const isSaturday = weekDay === 6;
  const isToday =
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day;    

  if (!day) return <div></div>;

  const className = [
    "relative p-2 text-center rounded-lg cursor-pointer transition-colors",
    holiday ? "bg-red-300 text-white" : "",
    !holiday && (isSunday || isSaturday) ? "bg-indigo-50 text-indigo-700 hover:bg-indigo-100" : "",
    !holiday && !isSunday && !isSaturday ? "hover:bg-gray-100" : "",
    isToday ? "ring-2 ring-blue-500 ring-inset" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={className}
      onMouseEnter={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
    >
      {holiday && isHovered && (
        <div className="absolute left-1/2 -translate-x-1/2 -top-2 -translate-y-full bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
          {holiday.name}
        </div>
      )}
      <div className="h-7 flex items-center justify-center">{day}</div>
    </div>
  );
};

export default Day;
