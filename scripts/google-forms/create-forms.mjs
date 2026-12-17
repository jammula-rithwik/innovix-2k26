#!/usr/bin/env node
/**
 * INNOVIX 2K26 — create the four event registration forms with the Forms API.
 *
 *   $env:GOOGLE_ACCESS_TOKEN = "ya29...."
 *   node scripts/google-forms/create-forms.mjs
 *
 * The token needs https://www.googleapis.com/auth/forms.body.
 * Links are written to scripts/google-forms/form-links.json.
 */

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const API = "https://forms.googleapis.com/v1";

const BRAND = {
  fest: "INNOVIX 2K26",
  date: "28 December 2026",
  venue: "GNIT Campus, Ibrahimpatnam, Hyderabad, Telangana 501506",
  contactEmail: "hackerrank.cse@gniindia.org",
  contactPhone: "8008295550",
  instagram: "https://instagram.com/hackerrank.cse",
};

/* ---------- item builders ------------------------------------------- */

const textQ = (title, { required = false, help, paragraph = false } = {}) => ({
  title,
  ...(help ? { description: help } : {}),
  questionItem: { question: { required, textQuestion: { paragraph } } },
});

const choiceQ = (title, values, { required = false, help, type = "RADIO" } = {}) => ({
  title,
  ...(help ? { description: help } : {}),
  questionItem: {
    question: {
      required,
      choiceQuestion: { type, options: values.map((value) => ({ value })) },
    },
  },
});

const checkboxQ = (title, values, opts = {}) => choiceQ(title, values, { ...opts, type: "CHECKBOX" });

const pageBreak = (title, help) => ({
  title,
  ...(help ? { description: help } : {}),
  pageBreakItem: {},
});

/* ---------- shared page --------------------------------------------- */

const COLLEGES = ["GNIT", "GNITC", "GNU"];

const BRANCHES = ["CSE", "CSM", "CSC", "AI/ML", "IT", "ECE", "EEE", "Mec", "Civil"];

const participantPage = () => [
  textQ("Full name", { required: true, help: "As it should appear on your certificate." }),
  textQ("Mobile number (WhatsApp)", {
    required: true,
    help: "10-digit Indian mobile number, no spaces or +91.",
  }),
  choiceQ("College", COLLEGES, { required: true, type: "DROP_DOWN" }),
  choiceQ("Year of study", ["1st year", "2nd year", "3rd year", "4th year", "Other"], { required: true }),
  choiceQ("Branch", BRANCHES, { required: true, type: "DROP_DOWN" }),
];

const teamPage = (team) => {
  if (!team) return [];
  if (team.max === 1) {
    return [textQ("Team / display name", { required: true, help: "Shown on the scoreboard." })];
  }
  const sizes = [];
  for (let i = team.min; i <= team.max; i++) sizes.push(String(i));
  const items = [textQ("Team name", { required: true })];
  if (team.min !== team.max) {
    items.push(choiceQ("Team size (including you)", sizes, { required: true }));
  }
  items.push(
    textQ("Teammates", {
      required: team.min > 1,
      paragraph: true,
      help:
        "One per line: Full name | Email | Mobile number." +
        (team.min > 1 ? "" : " Leave blank if you are entering solo."),
    })
  );
  return items;
};

const closingPage = () => [
  checkboxQ("The details above are correct, and I will follow the event rules and code of conduct.", ["I confirm"], {
    required: true,
  }),
  checkboxQ(`I agree to be contacted by the ${BRAND.fest} team about this event.`, ["I agree"], { required: true }),
];

/* ---------- event spec ---------------------------------------------- */

const EVENTS = [
  {
    id: "code-debugging",
    title: "Code Debugging",
    blurb:
      "Trace the glitch. Find the bug. Ship the fix. A timed debugging sprint where teams hunt down broken code and repair it under pressure.",
    team: { min: 2, max: 3 },
    fields: () => [
      choiceQ("Primary programming language", ["C", "C++", "Java", "Python", "JavaScript", "Other"], {
        required: true,
      }),
      textQ("GitHub profile", { help: "Optional, but helps us seed balanced teams." }),
    ],
  },
  {
    id: "quiz",
    title: "Quiz",
    blurb:
      "The pocket guide to almost everything. A fast, competitive tech quiz across programming, systems, security and general computing.",
    team: { min: 2, max: 2 },
    fields: () => [
      checkboxQ(
        "Topics you are strongest in",
        [
          "Programming & DSA",
          "Databases & SQL",
          "Computer networks",
          "AI & machine learning",
          "Cybersecurity",
          "Operating systems",
          "Web & cloud",
          "General tech trivia",
        ],
        { required: true }
      ),
      choiceQ("Preferred round format", [
        "Written prelims then stage finals",
        "Buzzer rounds throughout",
        "Either works",
      ]),
    ],
  },
  {
    id: "paper-presentation",
    title: "Paper Presentation",
    blurb:
      "Present original work or a sharp technical review to a panel of faculty and industry judges. Ideas that hold up under questioning.",
    team: null,
    fields: () => [
      textQ("Paper title", { required: true }),
      choiceQ(
        "Track",
        [
          "AI & machine learning",
          "Cybersecurity",
          "IoT & embedded systems",
          "Web, cloud & DevOps",
          "Data science & analytics",
          "Other",
        ],
        { required: true }
      ),
      textQ("Abstract", {
        required: true,
        paragraph: true,
        help: "150-300 words: the problem, your approach, results and why it matters.",
      }),
      choiceQ("Number of authors", ["1", "2", "3"], { required: true }),
      textQ("Co-authors", {
        paragraph: true,
        help: "One per line: Full name | Email | College.",
      }),
    ],
  },
  {
    id: "esports",
    title: "Esports",
    blurb:
      "Five players, one bracket, no second chances. Squad up for the INNOVIX arena and play for the campus title.",
    team: { min: 4, max: 5 },
    fields: () => [
      choiceQ("Game", ["BGMI", "Valorant", "Free Fire MAX", "FIFA", "Other"], { required: true }),
      textQ("Captain in-game name (IGN)", { required: true }),
      textQ("Full roster", {
        required: true,
        paragraph: true,
        help: "One player per line: IGN | Full name | Mobile number | In-game ID.",
      }),
      textQ("Discord / WhatsApp", {
        required: true,
        help: "Where we should reach the squad for brackets and match timings.",
      }),
    ],
  },
];

/* ---------- API plumbing -------------------------------------------- */

function token() {
  const t = process.env.GOOGLE_ACCESS_TOKEN;
  if (!t) {
    console.error("Set GOOGLE_ACCESS_TOKEN first.");
    process.exit(1);
  }
  return t;
}

async function call(path, { method = "GET", body } = {}) {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: "Bearer " + token(), "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text };
  }
  if (!res.ok) {
    throw new Error(`${method} ${path} -> ${res.status}\n${JSON.stringify(json, null, 2)}`);
  }
  return json;
}

function formDescription(event) {
  return (
    event.blurb +
    "\n\n" +
    `Date: ${BRAND.date}\n` +
    `Venue: ${BRAND.venue}\n\n` +
    "Entry is free for GNIT students; other colleges welcome. Only the team captain fills this form.\n\n" +
    `Questions: ${BRAND.contactEmail}  |  ${BRAND.contactPhone}\n` +
    BRAND.instagram
  );
}

function confirmation(event) {
  return (
    `You are registered for ${event.title} at ${BRAND.fest}!\n\n` +
    `Keep an eye on ${BRAND.contactEmail} and ${BRAND.instagram} for the schedule, venue details and rules.\n\n` +
    `See you on ${BRAND.date}.`
  );
}

function buildItems(event) {
  const items = [...participantPage(), pageBreak("Team", "Only the team captain needs to fill this form. Include every teammate below.")];
  const team = teamPage(event.team);
  if (!team.length) items.pop(); // no team page for solo-authored papers
  else items.push(...team);

  items.push(pageBreak(`${event.title} details`, "Tell us what we need to run your round smoothly."));
  items.push(...event.fields(), ...closingPage());
  return items;
}

async function createForm(event) {
  const form = await call("/forms", {
    method: "POST",
    body: { info: { title: `${BRAND.fest} · ${event.title} — Registration` } },
  });

  const items = buildItems(event);
  const requests = [
    { updateFormInfo: { info: { description: formDescription(event) }, updateMask: "description" } },
    ...items.map((item, index) => ({ createItem: { item, location: { index } } })),
  ];

  await call(`/forms/${form.formId}:batchUpdate`, { method: "POST", body: { requests } });
  await call(`/forms/${form.formId}:setPublishSettings`, {
    method: "POST",
    body: {
      publishSettings: { publishState: { isPublished: true, isAcceptingResponses: true } },
      updateMask: "publishState",
    },
  });
  await call(`/forms/${form.formId}:batchUpdate`, {
    method: "POST",
    body: {
      requests: [
        {
          updateSettings: {
            settings: { emailCollectionType: "RESPONDER_INPUT" },
            updateMask: "emailCollectionType",
          },
        },
      ],
    },
  });

  const final = await call(`/forms/${form.formId}`);
  return {
    id: event.id,
    title: event.title,
    formId: form.formId,
    responderUri: form.responderUri,
    editUrl: `https://docs.google.com/forms/d/${form.formId}/edit`,
    itemCount: (final.items || []).length,
    published: Boolean(final.publishSettings?.publishState?.isPublished),
  };
}

const results = [];
for (const event of EVENTS) {
  const created = await createForm(event);
  results.push(created);
  console.log(`${created.title}: ${created.responderUri}  (${created.itemCount} items, published=${created.published})`);
}

const here = dirname(fileURLToPath(import.meta.url));
await writeFile(join(here, "form-links.json"), JSON.stringify(results, null, 2) + "\n");

console.log("\nREGISTER_FORMS:");
console.log(
  JSON.stringify(
    Object.fromEntries(results.map((r) => [r.id, r.responderUri])),
    null,
    2
  )
);
