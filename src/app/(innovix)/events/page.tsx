import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArrowIcon } from "@/components/sites/innovix/icons";
import { asset } from "@/lib/asset";
import { EVENTS } from "@/lib/innovix-content";

export const metadata: Metadata = {
  title: "Register | INNOVIX 2026",
  description:
    "Register for the four arenas at INNOVIX 2K26 — Code Debugging, Quiz, Paper Presentation and Art & Craft — on 29th December 2026 in Hyderabad.",
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function EventsPage() {
  return (
    <main className="page shell">
      <header className="page-head">
        <p className="kicker">Registration · Innovix 2K26</p>
        <h1 className="page-title">Four arenas</h1>
        <p className="page-lede">
          Read the brief for each event, pick your arena and register through the form. All events
          run on 29 December 2026 at GNIT, Ibrahimpatnam.
        </p>
      </header>

      <section className="events" aria-label="INNOVIX events">
        {EVENTS.map((event) => {
          return (
            <article key={event.id} className="event-row">
              <span className="event-row__index">{pad(event.index)}</span>

              <Image
                src={asset(event.logo)}
                alt={`${event.title} emblem`}
                width={320}
                height={320}
                className="event-row__emblem"
                sizes="108px"
                unoptimized
              />

              <div className="event-row__head">
                <p className="event-row__cat">{event.category}</p>
                <h2 className="event-row__title">{event.title}</h2>
              </div>

              <p className="event-row__premise">{event.premise}</p>

              <div className="event-row__side">
                {event.register ? (
                  <a
                    href={event.register}
                    target="_blank"
                    rel="noreferrer"
                    className="event-row__register"
                  >
                    Register <ArrowIcon size={13} />
                  </a>
                ) : (
                  <span className="event-row__register">Opens soon</span>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <div className="events__note">
        <span>
          Registering for more than one event? Submit each form separately. Teams must register
          together.
        </span>
        <Link href="/contact" className="btn btn--line">
          Questions? Contact us
        </Link>
      </div>
    </main>
  );
}
