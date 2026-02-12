export const dateToUTC = (date: string): Date => {
	const [year, month, day] = date.split('-').map(Number);
	return new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
};
