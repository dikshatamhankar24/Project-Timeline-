export const formatDate = (date: Date) =>
  date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

export const generateTimeScale = (
  startDate: Date,
  endDate: Date,
  viewMode: "day" | "week" | "month"
): Array<{ date: Date; label: string }> => {
  const scale: Array<{ date: Date; label: string }> = [];
  const current = new Date(startDate);
  while (current <= endDate) {
    if (viewMode === "day") {
      scale.push({
        date: new Date(current),
        label: current.toLocaleDateString(undefined, { weekday: "short", day: "numeric" }),
      });
      current.setDate(current.getDate() + 1);
    } else if (viewMode === "week") {
      scale.push({
        date: new Date(current),
        label: `Week ${getWeekNumber(current)}`,
      });
      current.setDate(current.getDate() + 7);
    } else {
      scale.push({
        date: new Date(current),
        label: current.toLocaleDateString(undefined, { month: "short", year: "numeric" }),
      });
      current.setMonth(current.getMonth() + 1);
    }
  }
  return scale;
};

const getWeekNumber = (date: Date): number => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(),
