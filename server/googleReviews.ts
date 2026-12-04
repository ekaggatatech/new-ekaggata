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

const bengaluruPlaceId = "ChIJ0x37DKERrjsRrw9a5uYZvCE";
const mapsHref =
  "https://www.google.com/maps/place/Ekaggata+Technologies+%26+Consultancy+Services+Private+Limited/@12.9936445,77.6993401,17z/data=!4m6!3m5!1s0x3bae11a10cfb1dd3:0x21bc19e6e65a0faf!8m2!3d12.9936445!4d77.6993401";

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
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlaceReview[];
};

function isBengaluruOffice(place: Place): boolean {
  const name = place.displayName?.text ?? "";
  const address = place.formattedAddress ?? "";
  if (!/ekaggata/i.test(name)) return false;
  if (/noida|ghaziabad/i.test(address)) return false;
  if (!address) return true;
  return /bengaluru|bangalore|karnataka|trifecta|mahadevapura|560048/i.test(address);
}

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

  const details = await readPlace(
    await fetch(`https://places.googleapis.com/v1/places/${bengaluruPlaceId}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "id,displayName,formattedAddress,rating,userRatingCount,googleMapsUri,reviews",
      },
    }),
  );
  if (!isBengaluruOffice({ ...details, displayName: details.displayName ?? { text: "Ekaggata" } })) return empty;
  if (typeof details.rating !== "number" || typeof details.userRatingCount !== "number") return empty;

  const href = details.googleMapsUri || mapsHref;
  let quotes = quotesFrom(details, href);
  if (quotes.length === 0) quotes = await legacyQuotes(apiKey, details.id || bengaluruPlaceId, href);
  const value: GoogleReviews = {
    source: "Google",
    href,
    basis: "Bengaluru reviews",
    rating: details.rating,
    count: details.userRatingCount,
    quotes,
  };
  cached = { at: Date.now(), value };
  return value;
}
