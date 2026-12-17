import { garage, laps, profile, races, season, site, stats, trophy } from "@/data/portfolio";

const pad = (n: number) => String(n).padStart(2, "0");

export function Profile() {
  return (
    <section className="profile section" id="profile">
      <div className="section__head">
        <span className="mono tag">01 — Driver Profile</span>
        <span className="mono tag tag--dim">Lap 01 / 06</span>
      </div>

      <p className="statement js-statement">{profile.statement}</p>

      <div className="spec">
        <div className="spec__title">
          <h2 className="h-display" data-split>Spec Sheet</h2>
          <a className="btn btn--ghost" href={site.resume} download data-magnetic><span>Download CV ↓</span></a>
        </div>
        <dl className="spec__grid">
          {profile.spec.map(([k, v]) => (
            <div className="spec__row" data-reveal key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="stats section" id="stats">
      <div className="section__head">
        <span className="mono tag">02 — Career Stats</span>
        <span className="mono tag tag--dim">Telemetry · Season 25—26</span>
      </div>
      <h2 className="h-display stats__title" data-split>Numbers from the cockpit</h2>

      <div className="stats__grid">
        {stats.map((s) => (
          <article className={`stat${s.gold ? " stat--gold" : ""}`} data-reveal key={s.label}>
            {/* real value in the HTML for crawlers; the counter animates it on scroll */}
            <div className="stat__num">
              <span className="js-num" data-to={s.to} data-dec={s.dec}>{s.dec ? s.to.toFixed(s.dec) : s.to}</span>
              <sup>{s.suffix}</sup>
            </div>
            <p className="stat__label">{s.label}</p>
            <p className="stat__note mono">{s.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Season() {
  const total = pad(races.length + 1);
  return (
    <section className="season" id="season">
      <div className="season__pin">
        <div className="season__intro">
          <span className="mono tag">03 — On Track</span>
          <h2 className="h-display season__title">Season<br /><em>{season.year}</em></h2>
          <p className="season__sub">{season.sub}</p>
          <div className="season__progress mono">
            <span className="js-season-round">R01</span>
            <div className="season__bar"><span className="js-season-bar" /></div>
            <span>R{total}</span>
          </div>
        </div>

        <div className="season__track js-season-track">
          {races.map((r, i) => (
            <article className={`race${r.lime ? " race--lime" : ""}`} data-cursor="Scroll" key={r.title}>
              <div className="race__num" aria-hidden="true">{pad(i + 1)}</div>
              <header className="race__head">
                <span className="mono race__round">Round {pad(i + 1)} · {r.round}</span>
                <h3 className="race__title">{r.title}</h3>
                <p className="race__circuit mono">Circuit: {r.circuit}</p>
              </header>
              <div className="race__data">
                {r.data.map(([v, l]) => (
                  <div key={l}><strong>{v}</strong><span className="mono">{l}</span></div>
                ))}
              </div>
              <ul className="race__list">
                {r.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="chips">
                {r.chips.map((c) => <span key={c}>{c}</span>)}
              </div>
              {r.links && (
                <div className="race__links">
                  {r.links.map((l) => (
                    <a key={l.href} className="btn btn--ghost" href={l.href} target="_blank" rel="noopener" data-magnetic>
                      <span>{l.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}

          <article className="race race--next">
            <div className="race__num" aria-hidden="true">{total}</div>
            <header className="race__head">
              <span className="mono race__round">Round {total} · TBC</span>
              <h3 className="race__title">Your project<br />could be next.</h3>
            </header>
            <p className="race__lede">Need an engineer who can take a product from idea to a secure, deployed platform? Let&apos;s get it on the grid.</p>
            <a href="#contact" className="btn btn--lime" data-magnetic><span>Start a conversation →</span></a>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Garage() {
  return (
    <section className="garage section" id="garage">
      <div className="section__head">
        <span className="mono tag">04 — The Garage</span>
        <span className="mono tag tag--dim">Drag the sphere</span>
      </div>
      <div className="garage__layout">
        <div className="garage__sphere js-garage" data-cursor="Drag" />
        <div className="garage__info">
          <h2 className="h-display" data-split>What&apos;s under the hood</h2>
          <p className="garage__lede">{garage.lede}</p>
          <div className="garage__cats">
            {garage.cats.map(([title, items]) => (
              <div className="cat" data-reveal key={title}>
                <h3 className="mono">{title}</h3>
                <p>{items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section className="career" id="career">
      <div className="career__pin">
        <div className="career__canvas js-track" data-cursor="Scroll" />

        <div className="career__head">
          <div className="section__head">
            <span className="mono tag">05 — Career</span>
            <span className="mono tag tag--dim">Scroll to drive</span>
          </div>
          <h2 className="h-display career__title" data-split>The road to the grid</h2>
        </div>

        <div className="hud mono" aria-hidden="true">
          <div className="hud__block"><span className="hud__label">Lap</span><span className="hud__val">01/01</span></div>
          <div className="hud__block"><span className="hud__label">Sector</span><span className="hud__val js-hud-sector">00/{pad(laps.length)}</span></div>
          <div className="hud__block hud__block--g"><span className="hud__label">G</span><span className="hud__val js-hud-g">0.0</span></div>
          <div className="hud__block hud__block--speed">
            <span className="hud__rpm"><span className="js-hud-rpm" /></span>
            <span className="hud__speedrow"><span className="hud__gear js-hud-gear">N</span><span className="hud__val hud__speed js-hud-speed">000</span></span>
            <span className="hud__label">km/h</span>
          </div>
        </div>

        <ol className="laps">
          {laps.map((l) => (
            <li className={`lap${l.tone ? ` lap--${l.tone}` : ""}`} data-t={l.t} key={l.title}>
              <span className="lap__year">{l.year}</span>
              <span className="mono lap__tag">{l.tag}</span>
              <h3>{l.title}</h3>
              <p>{l.text}</p>
            </li>
          ))}
        </ol>

        <div className="minimap mono" aria-hidden="true">
          <div className="minimap__bar"><span className="js-track-bar" /></div>
          <div className="minimap__marks">
            {laps.map((l) => <span key={l.year}>{l.year}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Trophies() {
  return (
    <section className="trophies section" id="trophies">
      <div className="section__head">
        <span className="mono tag">06 — Trophy Cabinet</span>
        <span className="mono tag tag--dim">Drag to swing</span>
      </div>
      <div className="trophies__layout">
        <div className="trophies__medal js-medal" data-cursor="Drag" />
        <div className="trophies__info">
          <span className="mono tag tag--gold">{trophy.tag}</span>
          <h2 className="h-display" data-split>{trophy.title}</h2>
          <p>
            Competed in <strong>Google Cloud Agentic AI Day 2025</strong> in Bengaluru — a 30-hour, in-person challenge
            building intelligent AI agents with Gemini, Vertex AI and Google Cloud AI Studio, guided by expert mentors.
          </p>
          <ul className="trophies__meta mono">
            {trophy.meta.map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <span className="mono tag">07 — Pit Wall</span>
      <h2 className="contact__big js-contact-big" data-cursor="Email">
        <a href={`mailto:${site.email}`}>
          <span className="contact__line">Let&apos;s build</span>
          <span className="contact__line contact__line--outline">something fast</span>
        </a>
      </h2>
      <div className="contact__actions">
        <a className="btn btn--lime btn--lg" href={`mailto:${site.email}`} data-magnetic><span>{site.email}</span></a>
        <a className="btn btn--ghost btn--lg" href={site.linkedin} target="_blank" rel="noopener" data-magnetic><span>LinkedIn ↗</span></a>
        <a className="btn btn--ghost btn--lg" href={site.github} target="_blank" rel="noopener" data-magnetic><span>GitHub ↗</span></a>
        <a className="btn btn--ghost btn--lg" href={site.resume} download data-magnetic><span>Resume ↓</span></a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__sign" aria-hidden="true">{site.name}</div>
      <div className="footer__row mono">
        <span>© <span className="js-year">{new Date().getFullYear()}</span> {site.name}</span>
        <span className="js-clock">--:--:-- IST</span>
        <a href="#top" className="link-roll"><span data-text="Back to top ↑">Back to top ↑</span></a>
      </div>
    </footer>
  );
}
