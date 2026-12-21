import { useMemo, useState } from "react";
import { featuredInsight, insightFilters, insightLibrary } from "../content";
import { ContactBand } from "../sections/ContactBand";

export function InsightsPage() {
  const [filter, setFilter] = useState<(typeof insightFilters)[number]>("All insights");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return insightLibrary.filter((item) => {
      const matchesFilter =
        filter === "All insights" ||
        (filter === "Articles" && item.filter === "Articles") ||
        (filter === "Case Studies" && item.filter === "Case Studies") ||
        (filter === "Industry Perspectives" && item.filter === "Industry Perspectives") ||
        (filter === "Whitepapers" && item.filter === "Whitepapers");
      const matchesQuery =
        !needle || `${item.title} ${item.kicker} ${"keywords" in item ? item.keywords : ""}`.toLowerCase().includes(needle);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <>
      <section className="page-hero" aria-labelledby="insights-page-title">
        <div className="hero-bg" aria-hidden="true">
          <img
            src="/images/hero/insights.webp"
            alt=""
          />
        </div>
        <div className="wrap">
          <p className="crumb">Home / Insights</p>
          <p className="eyebrow light">Our Impact</p>
          <h1 id="insights-page-title">
            Perspectives on Markets,
            <br />
            Technology &amp; AI
          </h1>
          <p>
            Ideas and insights at the intersection of financial services, intelligent operations and digital
            engineering.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-title">
        <div className="wrap intro-grid">
          <div className="intro-frame reveal">
            <img src={featuredInsight.image} alt={featuredInsight.alt} loading="lazy" />
          </div>
          <div className="intro-copy reveal">
            <p className="eyebrow mono">{featuredInsight.kicker}</p>
            <h2 id="featured-title">{featuredInsight.title}</h2>
            <p>{featuredInsight.text}</p>
            <a className="btn btn-primary" href={featuredInsight.href}>
              {featuredInsight.cta}
            </a>
            <p className="fine">{featuredInsight.note}</p>
          </div>
        </div>
      </section>

      <section className="section band" id="library" aria-labelledby="library-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Insight Library</p>
            <h2 id="library-title">Explore Our Thinking</h2>
            <p className="lede">Filter by format or search by topic. Publication content remains illustrative until approved.</p>
          </div>
          <div className="filters reveal" role="tablist" aria-label="Insight types">
            {insightFilters.map((item) => (
              <button
                className={item === filter ? "filter active" : "filter"}
                type="button"
                key={item}
                role="tab"
                aria-selected={item === filter}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="search reveal">
            <span className="sr">Search insights</span>
            <input
              type="search"
              value={query}
              placeholder="Search by topic or keyword..."
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          {visible.length === 0 ? (
            <p className="lede reveal">No matching editorial concepts. Try another topic or filter.</p>
          ) : (
            <div className="insight-grid">
              {visible.map((item) => {
                const published = "href" in item && Boolean(item.href);
                const card = (
                  <>
                    <div className="insight-card-art">
                      <img src={item.image} alt={item.alt} loading="lazy" />
                    </div>
                    <div className="pad">
                      <p className="eyebrow mono">{item.kicker}</p>
                      <h3>{item.title}</h3>
                      <p className="text-link">{published && "cta" in item ? item.cta : "Read More →"}</p>
                      <p className="fine">{published && "date" in item ? item.date : "Content placeholder · not yet published"}</p>
                    </div>
                  </>
                );

                return published ? (
                  <a className="insight-card reveal" href={item.href} key={item.title}>
                    {card}
                  </a>
                ) : (
                  <article className="insight-card reveal" key={item.title}>
                    {card}
                  </article>
                );
              })}
            </div>
          )}
          <p className="fine reveal" style={{ marginTop: 22 }}>
            Showing {visible.length} editorial concept{visible.length === 1 ? "" : "s"}. Publication dates, authors and
            final content to be approved.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
