import { useEffect, useState } from "react";
import { reviews } from "../content";

type Quote = {
  rating: number;
  quote: string;
  author: string;
  meta: string;
  href?: string;
};

type Platform = {
  source: string;
  href: string;
  basis: string;
  rating?: number | null;
  count?: number | null;
  quotes: Quote[];
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.min(1, Math.max(0, rating - index));
        return (
          <span className="star" key={index}>
            <span className="star-base">★</span>
            <span className="star-fill" style={{ width: `${fill * 100}%` }}>
              ★
            </span>
          </span>
        );
      })}
    </span>
  );
}

function hasScore(review: Platform): review is Platform & { rating: number; count: number } {
  return typeof review.rating === "number" && typeof review.count === "number";
}

const shownReview = new Map<string, number>();

function nextQuote(source: string, quotes: Quote[]): Quote | null {
  if (quotes.length === 0) return null;
  const remembered = shownReview.get(source);
  if (remembered !== undefined) return quotes[remembered] ?? quotes[0];
  const key = `review-index:${source}`;
  let previous = -1;
  try {
    previous = Number(sessionStorage.getItem(key));
  } catch {
    previous = -1;
  }
  let index = Math.floor(Math.random() * quotes.length);
  if (quotes.length > 1 && index === previous) index = (index + 1) % quotes.length;
  shownReview.set(source, index);
  try {
    sessionStorage.setItem(key, String(index));
  } catch {
    /* The page still shows a review when storage is blocked. */
  }
  return quotes[index];
}

export function Reviews() {
  const [platforms, setPlatforms] = useState<Platform[]>(reviews);
  const [googleState, setGoogleState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [spotlight] = useState(() =>
    Object.fromEntries(
      reviews
        .filter((review) => review.source !== "Google")
        .map((review) => [review.source, nextQuote(review.source, review.quotes)]),
    ),
  );

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    fetch("/api/reviews", { signal: controller.signal, cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Reviews request failed");
        return response.json() as Promise<Platform>;
      })
      .then((google) => {
        if (!active) return;
        setPlatforms(reviews.map((item) => (item.source === "Google" ? { ...item, ...google, quotes: google.quotes ?? [] } : item)));
        setGoogleState(typeof google.rating === "number" ? "ready" : "unavailable");
      })
      .catch((error: unknown) => {
        if (!active || (error instanceof Error && error.name === "AbortError")) return;
        setGoogleState("unavailable");
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section className="section" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Reviews</p>
          <h2 id="reviews-title">How we are rated</h2>
          <p className="lede">
            Reviews published on{" "}
            {platforms.map((review, index) => (
              <span key={review.source}>
                {index > 0 && index < platforms.length - 1 ? ", " : null}
                {index === platforms.length - 1 ? " and " : null}
                <a href={review.href} target="_blank" rel="noreferrer">
                  {review.source}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
        <div className="review-board">
          {platforms.map((review) => {
            const featured = review.source === "Google" ? null : spotlight[review.source];
            return (
              <div className="review-col" key={review.source}>
                <a className="review reveal" href={review.href} target="_blank" rel="noreferrer">
                  <span className="review-source">{review.source}</span>
                  {hasScore(review) ? (
                    <>
                      <strong className="review-score">
                        {review.rating.toFixed(1)}
                        <span> / 5</span>
                      </strong>
                      <Stars rating={review.rating} />
                      <span className="review-count">
                        {review.count} {review.basis}
                      </span>
                    </>
                  ) : (
                    <span className="review-count">
                      {googleState === "loading" ? "Loading the live Google rating…" : "Open Google reviews"}
                    </span>
                  )}
                  {featured ? (
                    <>
                      <blockquote>{featured.quote}</blockquote>
                      <footer>
                        <strong>{featured.author}</strong>
                        <span>{featured.meta}</span>
                      </footer>
                    </>
                  ) : null}
                </a>
                {review.source === "Google"
                  ? review.quotes.map((item) => (
                      <a
                        className="quote reveal"
                        href={item.href ?? review.href}
                        target="_blank"
                        rel="noreferrer"
                        key={`${review.source}-${item.author}-${item.meta}`}
                      >
                        <Stars rating={item.rating} />
                        <blockquote>{item.quote}</blockquote>
                        <footer>
                          <strong>{item.author}</strong>
                          <span>{item.meta}</span>
                        </footer>
                      </a>
                    ))
                  : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
