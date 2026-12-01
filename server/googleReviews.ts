export type ReviewQuote = {
  rating: number;
  quote: string;
  author: string;
  meta: string;
  href: string;
};

export type GoogleReviews = {
  source: "Google";
  href: string;
  basis: string;
  rating: number | null;
  count: number | null;
  quotes: ReviewQuote[];
};

const mapsHref =
  "https://www.google.com/maps/search/?api=1&query=Ekaggata+Technologies+and+Consultancy+Services+Trifecta+Adatto+Bengaluru";

const empty: GoogleReviews = {
  source: "Google",
  href: mapsHref,
  basis: "Google reviews",
  rating: null,
  count: null,
  quotes: [],
};

type PlaceReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string };
};

type Place = {
  id?: string;
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlaceReview[];
};

let cached: { at: number; value: GoogleReviews } | null = null;

function quotesFrom(place: Place, fallbackHref: string): ReviewQuote[] {
  return (place.reviews ?? [])
    .map((review) => {
      const quote = review.text?.text?.trim() || review.originalText?.text?.trim() || "";
      const author = review.authorAttribution?.displayName?.trim() || "";
      if (!quote || !author || typeof review.rating !== "number") return null;
      return {
        rating: review.rating,
        quote,
        author,
        meta: review.relativePublishTimeDescription?.trim() || "",
        href: review.authorAttribution?.uri || fallbackHref,
      };
    })
    .filter((item): item is ReviewQuote => item !== null);
}

type LegacyReview = {
  author_name?: string;
  author_url?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
};

async function legacyQuotes(apiKey: string, placeId: string, fallbackHref: string): Promise<ReviewQuote[]> {
  const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  url.searchParams.set("place_id", placeId);
  url.searchParams.set("fields", "reviews");
  url.searchParams.set("key", apiKey);
  const response = await fetch(url);
  if (!response.ok) return [];
  const body = (await response.json()) as { status?: string; result?: { reviews?: LegacyReview[] } };
  if (body.status !== "OK") return [];
  return (body.result?.reviews ?? [])
    .map((review) => {
      const quote = review.text?.trim() || "";
      const author = review.author_name?.trim() || "";
      if (!quote || !author || typeof review.rating !== "number") return null;
      return {
        rating: review.rating,
        quote,
        author,
        meta: review.relative_time_description?.trim() || "",
        href: review.author_url || fallbackHref,
      };
    })
    .filter((item): item is ReviewQuote => item !== null);
}

async function readPlace(response: Response): Promise<Place> {
  if (!response.ok) {
    throw new Error(`Google Places responded ${response.status}`);
  }
  return (await response.json()) as Place;
}

export async function loadGoogleReviews(apiKey: string): Promise<GoogleReviews> {
  if (!apiKey) return empty;
  if (cached && Date.now() - cached.at < 60 * 60 * 1000) return cached.value;

  const headers = {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": apiKey,
    "X-Goog-FieldMask": "places.id,places.displayName,places.rating,places.userRatingCount,places.googleMapsUri",
  };
  const search = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers,
    body: JSON.stringify({
      textQuery: "Ekaggata Technologies Bengaluru",
      maxResultCount: 5,
      locationBias: {
        circle: {
          center: { latitude: 12.994132, longitude: 77.699967 },
          radius: 2000,
        },
      },
    }),
  });
  if (!search.ok) throw new Error(`Google Places search responded ${search.status}`);
  const found = (await search.json()) as { places?: Place[] };
  const place = found.places?.find(
    (item) =>
      /ekaggata/i.test(item.displayName?.text ?? "") &&
      typeof item.rating === "number" &&
      typeof item.userRatingCount === "number",
  );
  if (!place?.id || typeof place.rating !== "number" || typeof place.userRatingCount !== "number") return empty;

  let reviews = place.reviews;
  try {
    const details = await readPlace(
      await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(place.id)}`, {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
        },
      }),
    );
    reviews = details.reviews ?? reviews;
    place.rating = details.rating ?? place.rating;
    place.userRatingCount = details.userRatingCount ?? place.userRatingCount;
    place.googleMapsUri = details.googleMapsUri ?? place.googleMapsUri;
  } catch {
    reviews = place.reviews;
  }

  const href = place.googleMapsUri || mapsHref;
  let quotes = quotesFrom({ reviews }, href);
  if (quotes.length === 0) quotes = await legacyQuotes(apiKey, place.id, href);
  const value: GoogleReviews = {
    source: "Google",
    href,
    basis: "Google reviews",
    rating: place.rating,
    count: place.userRatingCount,
    quotes,
  };
  cached = { at: Date.now(), value };
  return value;
}
