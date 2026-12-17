import { nav, site } from "@/data/portfolio";

// React 18 types do not know `inert` yet; it renders as a plain attribute.
const inertAttr = { inert: "" } as Record<string, string>;

export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader__row mono">
        <span>{site.initials} / Portfolio</span>
        <span>Season 25—26</span>
      </div>
      <div className="loader__name">
        <span className="loader__line"><span>{site.firstName}</span></span>
        <span className="loader__line"><span>{site.lastName}</span></span>
      </div>
      <div className="loader__row loader__row--bottom">
        <div className="loader__bar"><span /></div>
        <div className="loader__count"><span className="js-count">0</span><sup>%</sup></div>
      </div>
    </div>
  );
}

export function Cursor() {
  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__ring"><span className="cursor__label" /></div>
      <div className="cursor__dot" />
    </div>
  );
}

export function Nav() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="nav__logo" data-magnetic aria-label="Back to top">
          {site.initials}<sup>{site.number}</sup>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="link-roll">
              <span data-text={l.label}>{l.label}</span>
            </a>
          ))}
        </nav>
        <a className="btn btn--lime nav__cta" href="#contact" data-magnetic><span>Let&apos;s talk</span></a>
        <button className="nav__burger" aria-label="Open menu" aria-expanded="false"><span /><span /></button>
      </header>

      {/* inert until opened, so its links are not keyboard-focusable while hidden */}
      <div className="menu" aria-hidden="true" {...inertAttr}>
        <div className="menu__bg" />
        <nav className="menu__links" aria-label="Mobile">
          {[...nav, { href: "#contact", label: "Contact" }].map((l, i) => (
            <a key={l.href} href={l.href}><span>{String(i + 1).padStart(2, "0")}</span>{l.label}</a>
          ))}
        </nav>
        <div className="menu__foot mono">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
        </div>
      </div>
    </>
  );
}
