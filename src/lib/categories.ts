export const categories = [
  'work',
  'finance',
  'ml-ai',
  'algorithms',
  'books',
] as const;

export type Category = (typeof categories)[number];
