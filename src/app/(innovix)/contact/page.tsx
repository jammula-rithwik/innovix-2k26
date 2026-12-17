import type { Metadata } from "next";

import { ContactForm } from "@/components/sites/innovix/contact-form";
import { InstagramIcon, MailIcon, PhoneIcon } from "@/components/sites/innovix/icons";
import { CONTACTS, SITE } from "@/lib/innovix-content";

export const metadata: Metadata = {
  title: "Contact | INNOVIX 2026",
  description: `Get in touch with the INNOVIX 2K26 team at ${SITE.college}, Hyderabad.`,
};

export default function ContactPage() {
  return (
    <main className="page shell">
      <header className="page-head">
        <p className="kicker">Official communication</p>
        <h1 className="page-title">Contact</h1>
        <p className="page-lede">
          Questions about INNOVIX 2K26, registration or the HackerRank Club? Write to us, or reach a
          coordinator directly. The fest runs on {SITE.dates}, {SITE.time}.
        </p>
      </header>

      <div className="contact-grid">
        <ContactForm />

        <aside className="contact-aside">
          <h2>Campus</h2>
          <div className="contact-map">
            <iframe
              title={`${SITE.college} campus map`}
              src={SITE.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={SITE.mapLink}
              target="_blank"
              rel="noreferrer"
              className="contact-map__link"
            >
              Open in Google Maps <span aria-hidden>↗</span>
            </a>
          </div>

          <div className="contact-address">
            <h2>Address</h2>
            <p>{SITE.address}</p>
            <p className="coords">{SITE.coords}</p>
          </div>

          <div className="contact-people">
            <h2>Coordinators</h2>
            {CONTACTS.map((person) => (
              <div key={person.name} className="contact-person">
                <p className="contact-person__name">{person.name}</p>
                <p className="contact-person__role">{person.role}</p>
                {person.email && (
                  <a href={`mailto:${person.email}`} className="contact-person__line">
                    <MailIcon size={13} /> {person.email}
                  </a>
                )}
                {person.phone && (
                  <a
                    href={`tel:${person.phone.replace(/\s/g, "")}`}
                    className="contact-person__line"
                  >
                    <PhoneIcon size={13} /> {person.phone}
                  </a>
                )}
                {person.instagram && (
                  <a
                    href={person.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-person__line"
                  >
                    <InstagramIcon size={13} /> @hackerrank.cse
                  </a>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}
