const useMonth = ({ year, month }: { year: number; month: number }) => {    
  const monthName = new Date(year, month).toLocaleString("default", {
    month: "long",
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }
    
  return {
    monthName,
    days,
  }
};

export default useMonth;
