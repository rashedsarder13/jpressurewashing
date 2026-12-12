/**
 * Genuine customer reviews only. Copy the text exactly as posted and link to the source.
 * While this list is empty the site shows the rating summary and links to the reviews.
 */
export type Review = {
  author?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  source: "Google" | "Facebook";
  url: string;
};

export const reviews: Review[] = [];
