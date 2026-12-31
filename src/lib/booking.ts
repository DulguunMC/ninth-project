export const PRICE = 20_000;
export const TIME = "10:00";
export const ROWS = ["A", "B", "C", "D", "E", "F"];
export const COLUMNS = [1, 2, 3, 4, 5, 6, 7, 8];
export const MAX_SEATS = 6;

export type Booking = { name: string; date: string; seats: string[]};

export function nextDates(now = new Date()) {
    const format = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ulaanbaatar"});
    return [0, 1, 2].map((day) => format.format(new Date(now.getTime() + day * 86_400_000)));
}

export function checkBooking(booking: Booking, dates: string[], taken: string[]) {
    const { name, date, seats } = booking;
    if (!name) return "Please type your name.";
    if (name.length > 50) return "That name is too long.";
    if (!dates.includes(date)) return "Please pick a date from the list.";
    if (seats.length === 0) return "Please pick at least one seat.";
    if (seats.length > MAX_SEATS) return `You can book up to ${MAX_SEATS} seats.`;
    if (new Set(seats).size !== seats.length) return "A seat is listed twice.";
    const real = (seat: string) => ROWS.includes(seat[0]) && COLUMNS.map(String).includes(seat.slice(1));
    if (!seats.every(real)) return "That seat does not exist.";
    if (seats.some((seat) => taken.includes(seat))) return "Sorry, one of those seats was just taken.";
    return null;
}