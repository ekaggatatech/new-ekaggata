type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  light?: boolean;
  titleId?: string;
};

export function SectionHeading({ eyebrow, title, lede, light = false, titleId }: SectionHeadingProps) {
  return (
    <div className={light ? "heading heading-light" : "heading"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  );
}
