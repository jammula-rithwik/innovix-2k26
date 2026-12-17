import Link from "next/link";

import { Countdown } from "@/components/sites/innovix/countdown";
import { ArrowIcon } from "@/components/sites/innovix/icons";
import { EVENTS, SITE } from "@/lib/innovix-content";

const pad = (value: number) => String(value).padStart(2, "0");

export function HomeHero() {
  return (
    <main className="home">
      <div className="home__strip">
        <div className="shell home__strip-inner">
          <span>{SITE.club}</span>
          <span>{SITE.department}</span>
          <span>GNIT · Hyderabad</span>
        </div>
      </div>

      <section className="shell hero">
        <p className="kicker">One-day technical fest · 2026</p>

        <h1 className="hero__title">
          Innovix <span className="hero__year">2K26</span>
        </h1>

        <div className="hero__grid">
          <div>
            <p className="hero__lede">
              A single day of code, questions, papers and arts &amp; crafts at Guru Nanak Institute
              of Technology. Four arenas, one campus — built by the{" "}
              <em>HackerRank Club CSE</em>.
            </p>

            <div className="hero__actions">
              <Link href="/events" className="btn btn--fill">
                Register <ArrowIcon size={14} />
              </Link>
            </div>
          </div>

          <aside className="hero__programme">
            <span className="label">Programme</span>
            <div className="programme">
              {EVENTS.map((event) => (
                <Link key={event.id} href="/events" className="programme__row">
                  <span className="programme__index">{pad(event.index)}</span>
                  <span className="programme__title">{event.title}</span>
                  <span className="programme__cat">{event.category}</span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="hero__band" aria-label="Countdown to INNOVIX 2026">
        <div className="shell hero__band-inner">
          <span className="label">Doors open in</span>
          <Countdown />
          <p className="hero__band-note">
            <b>29.12.2026</b>
            09:10 — 16:00
            <br />
            GNIT, Ibrahimpatnam
          </p>
        </div>
      </section>

      <div className="shell home__facts">
        <p className="home__fact">
          <b>Venue</b>
          {SITE.address}
        </p>
        <p className="home__fact">
          <b>Hosted by</b>
          {SITE.club} — Department of Computer Science &amp; Engineering.
        </p>
        <p className="home__fact">
          <b>Registration</b>
          ₹59 per solo, ₹100 per duo, ₹200 per team.
        </p>
      </div>
    </main>
  );
}
