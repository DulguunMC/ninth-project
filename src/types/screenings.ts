export type Screening = {
  movieId: number;
  hall: string;
  date: string;
  time: string;
};
export const screenings: Screening[] = [
    {movieId: 1003596, hall: "A", date: "DEC 25", time:"10:30"},
    {movieId: 1170608, hall: "B", date: "DEC 25", time:"10:30"},
    {movieId: 969681, hall: "C", date: "DEC 25", time:"10:30"},
    {movieId: 940009, hall: "D", date: "DEC 25", time:"10:30"},
    {movieId: 1623160, hall: "E", date: "DEC 25", time:"10:30"},
];