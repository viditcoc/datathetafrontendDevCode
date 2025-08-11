const groupDatesByYearMonthDay = (data) => {
  const result = {};

  data.forEach((entry) => {
    const rawDate = typeof entry === "string" ? entry : entry.starttime || entry.date;
    const date = new Date(rawDate);
    if (isNaN(date)) return;

    const year = date.getFullYear();
    const month = date.toLocaleString("default", { month: "long" });
    const day = date.getDate().toString().padStart(2, "0");

    if (!result[year]) result[year] = {};
    if (!result[year][month]) result[year][month] = new Set();
    result[year][month].add(day);
  });

  // Convert Sets to sorted arrays
  for (const year in result) {
    for (const month in result[year]) {
      result[year][month] = Array.from(result[year][month]).sort();
    }
  }

  return result;
};

export default groupDatesByYearMonthDay;
