/** Sample couple shown across the landing page: Meera and Arjun, 28 / 36 in Guna Milan. */
export const KOOTAS = [
  { name: "Varna", points: 1, max: 1 },
  { name: "Vashya", points: 2, max: 2 },
  { name: "Tara", points: 3, max: 3 },
  { name: "Yoni", points: 3, max: 4 },
  { name: "Graha Maitri", points: 5, max: 5 },
  { name: "Gana", points: 6, max: 6 },
  { name: "Bhakoot", points: 0, max: 7 },
  { name: "Nadi", points: 8, max: 8 },
] as const;

export const GUNA_TOTAL = KOOTAS.reduce((sum, k) => sum + k.points, 0);
