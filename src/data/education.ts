// Titles, schools, descriptions and degrees live in messages/*.json under `About.education.items.<key>`.
export const educations = [
  { key: 'media', period: '2024 - 2026' },
  { key: 'dtc', period: '2023 - 2024' },
  { key: 'bac', period: '2021 - 2022' },
];

export type Education = (typeof educations)[number];
