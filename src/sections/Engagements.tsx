import { CrystalArt } from "../components/Visuals";
import {  engagementModels } from "../content";

export function Engagements() {
  return (
    <section className="section band" id="consulting" aria-labelledby="consulting-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Consulting & delivery models</p>
          <h2 id="consulting-title">Flexible Engagement. Specialist Execution.</h2>
        </div>
        <div className="consult-grid" style={{ marginTop: 28 }}>
          <div className="reveal">
            <div className="consult-photo">
              <CrystalArt variant="lattice" label="Consulting team aligned around a delivery plan" />
            </div>
            {/* <ul className="check-list">
              {consultingPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul> */}
          </div>
          <div className="models">
            {engagementModels.map((model, index) => (
              <div className="model reveal" key={model}>
                <span>0{index + 1}</span>
                {model}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
