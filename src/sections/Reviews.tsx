import { reviews } from "../content";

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

export function Reviews() {
  return (
    <section className="section" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Reviews</p>
          <h2 id="reviews-title">How we are rated</h2>
          <p className="lede">Reviews published on Google, AmbitionBox and Glassdoor.</p>
        </div>
        <div className="review-board">
          {reviews.map((review) => (
            <div className="review-col" key={review.source}>
              <div className="review reveal">
                <span className="review-source">{review.source}</span>
                <strong className="review-score">
                  {review.rating.toFixed(1)}
                  <span> / 5</span>
                </strong>
                <Stars rating={review.rating} />
                <span className="review-count">
                  {review.count} {review.basis}
                </span>
              </div>
              {review.quotes.map((item) => (
                <article className="quote reveal" key={`${review.source}-${item.author}-${item.meta}`}>
                  <Stars rating={item.rating} />
                  <blockquote>{item.quote}</blockquote>
                  <footer>
                    <strong>{item.author}</strong>
                    <span>{item.meta}</span>
                  </footer>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
