import { Fragment } from "react";
import Image from "next/image";
import { hero, marquee, site } from "@/data/portfolio";

export function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero__glow" />
        <div className="hero__bgtext" aria-hidden="true">
          <span className="hero__bgword js-hero-word">{site.firstName}</span>
        </div>

        <div className="hero__portrait" data-cursor="Reveal">
          <div className="hero__portrait-inner">
            <div className="hero__canvas js-hero-canvas" />
            <Image
              className="hero__img"
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              width={1092}
              height={1456}
              priority
              sizes="(max-width: 900px) 90vw, 45vw"
            />
          </div>
        </div>

        <div className="hero__signature" aria-hidden="true">{site.name}</div>

        <div className="hero__left">
          <p className="eyebrow mono"><span className="dot" /> {hero.eyebrow}</p>
          <h1 className="hero__title" data-split>
            <span className="sr-only">{site.name} — </span>
            {hero.titleLead} <em>{hero.titleEm}</em>.
          </h1>
        </div>

        <div className="hero__right mono">
          <p>{site.location}</p>
          <p className="js-clock">--:--:-- IST</p>
          <p className="hero__status"><span className="dot dot--live" />Open to opportunities</p>
        </div>

        <a href="#profile" className="hero__scroll mono" data-cursor="Scroll">
          <span>Scroll</span>
          <span className="hero__scroll-line" />
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track js-marquee">
          {[0, 1].map((g) => (
            <div className="marquee__group" key={g}>
              {marquee.map((m) => (
                <Fragment key={m}>
                  <span>{m}</span><i>✦</i>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
