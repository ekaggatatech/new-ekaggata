import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string };
type Group = "people" | "office" | "events";

/*
 * Photo galleries
 * ---------------
 * Office space and get-together photos are picked up automatically: drop image files (png, jpg, webp)
 * into these folders and they appear on the page, sorted by file name.
 *   src/assets/life/office/   -> "Spaces Designed for Great Work"
 *   src/assets/life/events/   -> "Get-togethers & Celebrations"
 * The file name becomes the caption/alt text, e.g. "01-bengaluru-workspace.jpg" -> "Bengaluru workspace".
 */
function loadPhotos(files: Record<string, string>): Photo[] {
  return Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src]) => {
      const name = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
      const alt = name.replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
      return { src, alt: alt ? alt.charAt(0).toUpperCase() + alt.slice(1) : "Life at Ekaggata" };
    });
}

const officePhotos = loadPhotos(
  import.meta.glob("../assets/life/office/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>,
);

const eventPhotos = loadPhotos(
  import.meta.glob("../assets/life/events/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>,
);

const peoplePhotos: Photo[] = [
  { src: "/images/home/life-at-ekaggata-1.webp", alt: "Team collaboration at Ekaggata" },
  { src: "/images/home/life-at-ekaggata-2.webp", alt: "Engineers working on enterprise technology" },
  { src: "/images/home/life-at-ekaggata-3.webp", alt: "Modern workplace and team discussion" },
];

const groups: Record<Group, Photo[]> = { people: peoplePhotos, office: officePhotos, events: eventPhotos };
const allPhotos: { group: Group; photo: Photo }[] = (Object.keys(groups) as Group[]).flatMap((group) =>
  groups[group].map((photo) => ({ group, photo })),
);
const groupLabel: Record<Group, string> = {
  people: "Our people",
  office: "Our office space",
  events: "Get-togethers & celebrations",
};

const stats = [
  { value: "3", label: "Locations", text: "Bengaluru, Noida & Brisbane" },
  { value: "100+", label: "Professionals", text: "Technology & business specialists" },
  { value: "1", label: "Team", text: "Consulting, AI & engineering together" },
];

const values = [
  {
    title: "Learn continuously",
    text: "Specialists across consulting, AI and engineering sharing knowledge on real delivery.",
  },
  {
    title: "Work with purpose",
    text: "Contribute to programmes and products that reach production, not just decks.",
  },
  {
    title: "Grow across locations",
    text: "Build your career across Bengaluru, Noida and Brisbane with teams that collaborate daily.",
  },
];

const spaces = [
  { title: "Open collaboration", text: "Light-filled lounges and shared tables where teams meet, talk and build." },
  { title: "Meeting rooms", text: "Well-equipped rooms for client discussions, planning and design reviews." },
  { title: "Room to focus", text: "Quiet work areas that balance collaboration with deep, uninterrupted work." },
];

function Caption({ text }: { text: string }) {
  return (
    <span className="life-tile-caption">
      <span>{text}</span>
      <span className="life-tile-zoom" aria-hidden="true">
        ⤢
      </span>
    </span>
  );
}

/** A photo tile that keeps the picture's natural proportions and opens the lightbox on click. */
function Tile({ photo, onOpen, capWidth = true }: { photo: Photo; onOpen: () => void; capWidth?: boolean }) {
  const [ratio, setRatio] = useState(4 / 3);
  const measure = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setRatio(img.naturalWidth / img.naturalHeight);
  }, []);

  return (
    <button
      type="button"
      className="life-tile reveal"
      style={{ flexGrow: ratio, flexBasis: `${ratio * 230}px`, maxWidth: capWidth ? `${ratio * 520}px` : undefined }}
      onClick={onOpen}
      aria-label={`Open photo: ${photo.alt}`}
    >
      <img
        ref={measure}
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        onLoad={(event) => {
          const img = event.currentTarget;
          if (img.naturalWidth > 0) setRatio(img.naturalWidth / img.naturalHeight);
        }}
      />
      <Caption text={photo.alt} />
    </button>
  );
}

/**
 * Photo rows. Without `layout` the photos flow and wrap on their own. With `layout` (e.g. [4, 2]) the photos are
 * placed in fixed rows of that many photos each; any extra photos go into a final row.
 */
function Rows({
  group,
  onOpen,
  layout,
}: {
  group: Group;
  onOpen: (group: Group, index: number) => void;
  layout?: number[];
}) {
  const photos = groups[group];
  if (photos.length === 0) {
    return (
      <div className="life-empty reveal">
        <p>Photos coming soon.</p>
      </div>
    );
  }
  if (layout) {
    const rows: { photo: Photo; index: number }[][] = [];
    let start = 0;
    for (const size of layout) {
      if (start >= photos.length) break;
      rows.push(photos.slice(start, start + size).map((photo, offset) => ({ photo, index: start + offset })));
      start += size;
    }
    if (start < photos.length) rows.push(photos.slice(start).map((photo, offset) => ({ photo, index: start + offset })));
    return (
      <div className="life-rows-fixed">
        {rows.map((row) => (
          <div className="life-rows fixed" key={row[0].photo.src}>
            {row.map(({ photo, index }) => (
              <Tile key={photo.src} photo={photo} capWidth={false} onOpen={() => onOpen(group, index)} />
            ))}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="life-rows">
      {photos.map((photo, index) => (
        <Tile key={photo.src} photo={photo} onOpen={() => onOpen(group, index)} />
      ))}
    </div>
  );
}

function Lightbox({ index, onClose, onMove }: { index: number; onClose: () => void; onMove: (step: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { group, photo } = allPhotos[index];
  const groupItems = allPhotos.filter((item) => item.group === group);
  const position = groupItems.findIndex((item) => item.photo.src === photo.src) + 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onMove(1);
      if (event.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onMove]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${groupLabel[group]} photo viewer`} onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close photo">
        ✕
      </button>
      <button
        type="button"
        className="lightbox-btn lightbox-prev"
        onClick={(event) => {
          event.stopPropagation();
          onMove(-1);
        }}
        aria-label="Previous photo"
      >
        ‹
      </button>
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <img src={photo.src} alt={photo.alt} />
        <figcaption>
          <strong>{photo.alt}</strong>
          <span>
            {groupLabel[group]} · {position} / {groupItems.length}
          </span>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-btn lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          onMove(1);
        }}
        aria-label="Next photo"
      >
        ›
      </button>
    </div>
  );
}

export function LifePage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = (group: Group, index: number) => {
    const offset = allPhotos.findIndex((item) => item.group === group);
    setOpenIndex(offset + index);
  };
  const close = useCallback(() => setOpenIndex(null), []);
  const move = useCallback(
    (step: number) =>
      setOpenIndex((current) => (current === null ? null : (current + step + allPhotos.length) % allPhotos.length)),
    [],
  );

  return (
    <>
      <section className="page-hero" aria-labelledby="life-page-title">
        <div className="hero-bg" aria-hidden="true">
          <img src="/images/hero/careers.webp" alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">
            <a href="#/careers">Home / Careers</a> / Life at Ekaggata
          </p>
          <p className="eyebrow light">Life at Ekaggata</p>
          <h1 id="life-page-title">
            Great Technology Begins
            <br />
            With Great People.
          </h1>
          <p>
            Passionate professionals, diverse expertise and a shared commitment to continuous learning, innovation and
            excellence — across Bengaluru, Noida and Brisbane.
          </p>
          <div className="hero-actions">
            <a className="btn btn-blue" href="#/careers">
              Build Your Career With Us →
            </a>
            <a className="btn btn-line" href="#/life/office">
              See Our Office →
            </a>
          </div>
        </div>
      </section>

      <section className="life-stats" aria-label="Ekaggata at a glance">
        <div className="wrap life-stats-grid">
          {stats.map((item) => (
            <div className="life-stat reveal" key={item.label}>
              <strong>{item.value}</strong>
              <span>
                <b>{item.label}</b>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="life-people-title">
        <div className="wrap life-people">
          <div className="life-people-copy reveal">
            <p className="eyebrow mono">Our People</p>
            <h2 id="life-people-title">Collaboration at the Centre.</h2>
            <p className="lede">
              Teams that work closely together, share ideas openly and take pride in what they build for financial
              institutions and enterprises.
            </p>
            <ul className="life-values">
              {values.map((item, index) => (
                <li key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="life-collage">
            {peoplePhotos.map((photo, index) => (
              <button
                type="button"
                key={photo.src}
                className={`life-collage-tile reveal ${index === 0 ? "wide" : index === 1 ? "tall" : "full"}`}
                onClick={() => open("people", index)}
                aria-label={`Open photo: ${photo.alt}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <Caption text={photo.alt} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" id="office" aria-labelledby="life-office-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Our Workplace</p>
            <h2 id="life-office-title">Spaces Designed for Great Work.</h2>
            <p className="lede">A look at the spaces where our teams design, build and deliver.</p>
          </div>
          <Rows group="office" onOpen={open} />
          <div className="life-spaces">
            {spaces.map((item) => (
              <article className="life-space reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="events" aria-labelledby="life-events-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Together</p>
            <h2 id="life-events-title">Get-togethers &amp; Celebrations.</h2>
            <p className="lede">
              Great teams are built beyond the desk. Moments from team dinners, outings and the conversations that
              happen around them.
            </p>
          </div>
          <Rows group="events" onOpen={open} layout={[4, 2]} />
        </div>
      </section>

      <section className="section cta" aria-labelledby="life-cta">
        <div className="wrap reveal">
          <p className="eyebrow light">Join Ekaggata</p>
          <h2 id="life-cta">Ready to Build What&apos;s Next?</h2>
          <p>Share your background and interests. We will follow up when opportunities align with your expertise.</p>
          <div className="cta-actions">
            <a className="btn btn-blue" href="#/careers">
              Explore Careers →
            </a>
            <a className="btn btn-line" href="#/contact">
              Contact Us →
            </a>
          </div>
        </div>
      </section>

      {openIndex !== null ? <Lightbox index={openIndex} onClose={close} onMove={move} /> : null}
    </>
  );
}
