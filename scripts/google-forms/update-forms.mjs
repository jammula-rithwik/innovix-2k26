#!/usr/bin/env node
/**
 * INNOVIX 2K26 — patch the already-created registration forms.
 *
 *   $env:GOOGLE_ACCESS_TOKEN = "ya29...."
 *   node scripts/google-forms/update-forms.mjs
 *
 * Applies the current participant page to every form listed in
 * form-links.json: drops "City" and "How did you hear about INNOVIX 2K26?",
 * turns College and Branch into dropdowns. Safe to re-run.
 *
 * A text question cannot be converted in place (a Question holds exactly one
 * question type and updateMask cannot clear the old one), so those items are
 * deleted and recreated at the same position.
 */

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const API = "https://forms.googleapis.com/v1";
const COLLEGES = ["GNIT", "GNITC", "GNU"];
const BRANCHES = ["CSE", "CSM", "CSC", "AI/ML", "IT", "ECE", "EEE", "Mec", "Civil"];

const DROP_TITLES = ["City", "How did you hear about INNOVIX 2K26?", "Anything else we should know?", "Experience level"];

const DROPDOWNS = [
  { title: "College", sources: ["College / Institution", "College"], options: COLLEGES },
  { title: "Branch", sources: ["Branch / Department", "Branch"], options: BRANCHES },
];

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
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status}\n${JSON.stringify(json, null, 2)}`);
  return json;
}

const batch = (formId, requests) =>
  call(`/forms/${formId}:batchUpdate`, { method: "POST", body: { requests } });

async function indexOfTitle(formId, title) {
  const form = await call(`/forms/${formId}`);
  const index = (form.items || []).findIndex((item) => item.title === title);
  return { form, index };
}

async function removeItem(formId, title) {
  const { index } = await indexOfTitle(formId, title);
  if (index === -1) return false;
  await batch(formId, [{ deleteItem: { location: { index } } }]);
  return true;
}

async function replaceWithDropdown(formId, from, title, options, alreadyPresent) {
  if (alreadyPresent) return false;
  const { index } = await indexOfTitle(formId, from);
  if (index === -1) return false;

  await batch(formId, [
    { deleteItem: { location: { index } } },
    {
      createItem: {
        item: {
          title,
          questionItem: {
            question: {
              required: true,
              choiceQuestion: { type: "DROP_DOWN", options: options.map((value) => ({ value })) },
            },
          },
        },
        location: { index },
      },
    },
  ]);
  return true;
}

async function patchForm(link) {
  const changes = [];

  for (const title of DROP_TITLES) {
    if (await removeItem(link.formId, title)) changes.push(`removed ${title}`);
  }

  for (const spec of DROPDOWNS) {
    const { form } = await indexOfTitle(link.formId, spec.title);
    const items = form.items || [];
    const alreadyDropdown = items.some(
      (item) =>
        item.title === spec.title &&
        item.questionItem?.question?.choiceQuestion?.type === "DROP_DOWN" &&
        (item.questionItem.question.choiceQuestion.options || []).length === spec.options.length
    );
    if (alreadyDropdown) continue;

    for (const source of spec.sources) {
      if (await replaceWithDropdown(link.formId, source, spec.title, spec.options, false)) {
        changes.push(`${spec.title} -> dropdown`);
        break;
      }
    }
  }

  const final = await call(`/forms/${link.formId}`);
  const items = final.items || [];
  const branch = items.find((item) => item.title === "Branch");
  const college = items.find((item) => item.title === "College");

  return {
    form: link.title,
    changes,
    pageOne: items.slice(0, 5).map((item) => item.title),
    college: college?.questionItem?.question?.choiceQuestion?.options?.map((o) => o.value) || null,
    branch: branch?.questionItem?.question?.choiceQuestion?.options?.map((o) => o.value) || null,
    leftovers: DROP_TITLES.filter((t) => items.some((item) => item.title === t)),
  };
}

const here = dirname(fileURLToPath(import.meta.url));
const links = JSON.parse(await readFile(join(here, "form-links.json"), "utf8"));

for (const link of links) {
  console.log(JSON.stringify(await patchForm(link)));
}
