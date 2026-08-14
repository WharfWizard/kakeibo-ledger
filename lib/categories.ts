import { Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    key: "needs",
    label: "Needs",
    hex: "#435A66",
    description: "Essentials — rent, groceries, bills",
  },
  {
    key: "wants",
    label: "Wants",
    hex: "#B3803F",
    description: "Chosen pleasures — dining out, hobbies",
  },
  {
    key: "culture",
    label: "Culture",
    hex: "#6B5B95",
    description: "Books, learning, music, museums",
  },
  {
    key: "unexpected",
    label: "Unexpected",
    hex: "#A14D4D",
    description: "Repairs, gifts, surprises",
  },
];

export function categoryByKey(key: string): Category {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[0];
}
