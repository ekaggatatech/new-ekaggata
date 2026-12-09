import { ToolIcon } from "../components/ToolIcon";
import { platformGroups } from "../content";

const copies = [0, 1, 2, 3];

export function Ecosystem() {
  return (
    <section className="section" id="tools" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow mono">Technology Ecosystem</p>
          <h2 id="tools-title">The Tools to Connect Ambition With Execution.</h2>
          <p className="lede">
            Platform and engineering expertise across capital markets systems, modern stacks and enterprise
            infrastructure.
          </p>
        </div>
        <div className="stack-groups">
          {platformGroups.map((group, index) => (
            <div className="stack-group reveal" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tool-marquee">
                <div className="tool-track" style={{ animationDuration: `${32 + index * 6}s` }}>
                  {copies.map((copy) => (
                    <div className="tool-set" key={copy} aria-hidden={copy > 0}>
                      {group.items.map((item) => (
                        <div className="tool" key={`${copy}-${item}`}>
                          <ToolIcon name={item} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="disclaimer reveal">
          Technology names indicate areas of expertise. No certification or partnership is implied.
        </p>
      </div>
    </section>
  );
}
