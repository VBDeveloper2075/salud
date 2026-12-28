export interface DailyVideo {
  title: string;
  embedUrl: string;
}

/**
 * Lista estática de videos de salud y rutinas (formato embed de YouTube).
 * Sin API externa: el mismo índice se usa durante todo el día.
 */
export const dailyVideos: DailyVideo[] = [
  {
    title: "Yoga de 10 minutos para principiantes",
    embedUrl: "https://www.youtube.com/embed/j7rKKpwdXNE",
  },
  {
    title: "Yoga suave de 10 minutos",
    embedUrl: "https://www.youtube.com/embed/3X0hEHop8ec",
  },
  {
    title: "Flujo de yoga fácil de 10 minutos",
    embedUrl: "https://www.youtube.com/embed/t3joHNOOyYY",
  },
  {
    title: "Entrenamiento de 10 minutos en casa para principiantes",
    embedUrl: "https://www.youtube.com/embed/0waINf_FSPY",
  },
  {
    title: "Rutina de cuerpo completo de 10 minutos",
    embedUrl: "https://www.youtube.com/embed/VCej2XWo3-I",
  },
];

/** Día del año en hora local: 1 (1 ene) … 365/366 (31 dic). */
export function getDayOfYear(date: Date = new Date()): number {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.floor((date.getTime() - startOfYear.getTime()) / msPerDay);
}

/** Mismo video durante las 24 horas de un día: díaDelAño % cantidad de videos. */
export function getDailyVideoForDay(dayOfYear: number): DailyVideo {
  const index = dayOfYear % dailyVideos.length;
  return dailyVideos[index]!;
}
