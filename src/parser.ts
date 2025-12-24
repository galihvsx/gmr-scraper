import type { ParsedReview } from "./types";

/**
 * Parses an array of raw reviews from Google Maps (listentitiesreviews endpoint).
 * @param reviews - The array of reviews to parse.
 * @returns An array of parsed review objects.
 */
export function parseReviews(reviews: any[]): ParsedReview[] {
  return reviews.map((review: any) => {
    const authorInfo = review[0] || [];
    const images = null;
    const response = null;

    return {
      review_id: review[10] as string,
      time: {
        published: review[1] as string,
        last_edited: null,
      },
      author: {
        name: authorInfo[1] as string,
        profile_url: authorInfo[0] as string,
        url: authorInfo[0] as string,
        id: review[6] as string,
      },
      review: {
        rating: review[4] as number,
        text: parseText(review[3] as string | null).text,
        original_text: parseText(review[3] as string | null).original_text,
        language: review[32] as string | null,
      },
      images: images,
      source: review[10] as string,
      response: response,
    };
  });
}

function parseText(text: string | null): {
  text: string | null;
  original_text: string | null;
} {
  if (!text) return { text: null, original_text: null };

  const splitPattern = /\n\n\((.+?)\)\n/g;
  const match = splitPattern.exec(text);

  if (match) {
    const splitIndex = match.index;
    const originalHeaderLength = match[0].length;

    const firstPart = text.substring(0, splitIndex);
    const secondPart = text.substring(splitIndex + originalHeaderLength);

    const translationParamMatch = firstPart.match(/^\((.+?)\) /);
    let translatedText = firstPart;

    if (translationParamMatch) {
      translatedText = firstPart.substring(translationParamMatch[0].length);
    }

    return {
      text: translatedText,
      original_text: secondPart,
    };
  }

  return { text: text, original_text: null };
}
