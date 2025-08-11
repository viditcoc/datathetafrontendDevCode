import { format, parse } from 'date-fns';

const formatDate = (dateString, style = 'short') => {
  if (!dateString) return { date: 'Invalid date', time: 'Invalid time' };

  try {
    let date;
    // Try parsing with 'T' first (ISO 8601 format)
    date = parse(dateString, "yyyy-MM-dd'T'HH:mm:ss", new Date());
    // If parsing fails, try with space
    if (isNaN(date)) {
      date = parse(dateString, 'yyyy-MM-dd HH:mm:ss', new Date());
    }
    // If both attempts fail, return error
    if (isNaN(date)) return { date: 'Invalid date', time: 'Invalid time' };

    let formattedDate;
    switch (style) {
      case 'short':
        formattedDate = format(date, 'M/d/yyyy');
        break;
      case 'long':
        formattedDate = format(date, 'dd-MMM-yyyy');
        break;
      default:
        formattedDate = format(date, 'M/d/yyyy');
    }

    const formattedTime = format(date, 'HH:mm:ss');

    return { date: formattedDate, time: formattedTime };
  } catch {
    return { date: 'Invalid date', time: 'Invalid time' };
  }
};

export default formatDate;