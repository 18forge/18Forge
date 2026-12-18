import { closing, disciplines, expertise, hero, work } from "./content";
import { Closing, SiteShell, WorkShot, findWork, mailto, workHref } from "./site-chrome";

// The few projects the landing page shows; the rest are on /portfolio.
const homeWork = findWork(work.home);

export default function Home() {
  return (
    <SiteShell>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">{hero.headline}</h1>
        <div className="hero-foot">
          <p className="hero-lede">{hero.subhead}</p>
          <div className="actions">
            <a className="button" href={mailto}>
              {hero.cta}
            </a>
            <a className="quiet-link" href={work.path}>
              {hero.secondary}
            </a>
          </div>
        </div>
      </section>

      <section id={work.id} className="section home-work" aria-labelledby="work-title">
        <header className="work-head">
          <h2 id="work-title">{work.title}</h2>
          <p className="section-intro">{work.intro}</p>
        </header>

        <div className="feature-list">
          {homeWork.map((item, i) => (
            <a key={item.slug} className={`feature ${i === 0 ? "feature-wide" : "feature-split"}`} href={workHref(item)}>
              <WorkShot item={item} eager={i === 0} />
              <span className="feature-copy">
                <span className="feature-name">{item.name}</span>
                <span className="feature-body">
                  {item.body}
                  {item.soon && <span className="soon"> {work.soon}</span>}
                </span>
                <span className="feature-meta">{item.label}</span>
              </span>
            </a>
          ))}
        </div>

        <a className="quiet-link section-more" href={work.path}>
          {work.more}
        </a>
      </section>

      <section className="section home-disciplines" aria-labelledby="disciplines-title">
        <header className="disciplines-head">
          <h2 id="disciplines-title">{disciplines.title}</h2>
          <p className="section-intro">{disciplines.intro}</p>
        </header>

        <ul className="discipline-rows">
          {disciplines.items.map((item) => (
            <li key={item.id}>
              <a className="discipline-line" href={`${expertise.path}#${item.id}`}>
                <span className="discipline-title">{item.title}</span>
                <span className="discipline-summary">{item.summary}</span>
              </a>
            </li>
          ))}
        </ul>

        <a className="quiet-link section-more" href={expertise.path}>
          {disciplines.more}
        </a>
      </section>

      <Closing title={closing.home} note />
    </SiteShell>
  );
}
