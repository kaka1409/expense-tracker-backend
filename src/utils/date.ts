function convertStringToDate(dateString: string): Date {
  const date = new Date(dateString);
  return date;
}

function formatDateToMMDDYYYY(dateString: string, isISO = false): string {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = date.getFullYear();
  return isISO ? `${month}-${day}-${year}` : `${month}/${day}/${year}`;
}

function formatDateToYYYYMMDD(dateString: string, isISO = false): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return isISO ? `${year}-${month}-${day}` : `${year}/${month}/${day}`;
}

export { convertStringToDate, formatDateToMMDDYYYY, formatDateToYYYYMMDD };
