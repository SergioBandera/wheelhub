export const formatDateToBack = (value: Date | null) => {
  const formatDate = value?.toISOString().split("T")[0];
  return formatDate;
};

export const formatDateToPrint = (date: string | Date | null | undefined) => {
  if (date) {
    const calendarDate = new Date(date);
    return calendarDate;
  } else return null;
};
