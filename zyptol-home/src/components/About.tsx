import { about } from "../config";
import { waLink } from "../cart";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-intro">
        <div>
          <h2>About Zyptol Home</h2>
          <p className="lead">{about.lead}</p>
          {about.story.map((text) => <p key={text}>{text}</p>)}
        </div>
        <img src={about.image} alt={about.imageAlt} loading="lazy" width="864" height="1152" />
      </div>

      <div className="purpose">
        <article><h3>Our mission</h3><p>{about.mission}</p></article>
        <article><h3>Our vision</h3><p>{about.vision}</p></article>
      </div>

      <h3 className="about-title">Our approach to responsible home cleaning</h3>
      <ul className="approach">{about.approach.map(([t, d]) => <li key={t}><h4>{t}</h4><p>{d}</p></li>)}</ul>

      <h3 className="about-title">What we value</h3>
      <dl className="values">{about.values.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>

      <div className="about-cta">
        <p>Curious about the launch range?</p>
        <a className="btn" href={waLink("Hello Zyptol Home! I would like to know more about your launch range.")} target="_blank" rel="noreferrer">Ask us on WhatsApp</a>
      </div>
    </section>
  );
}
