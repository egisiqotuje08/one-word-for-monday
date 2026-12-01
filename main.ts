// One Word for Monday — make.fun bounty entry
// https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d
//
// The entry is one word put forward as the new name of Monday, written to
// /output/entry.txt. Nothing else comes with it: no pitch, no explanation,
// just the word itself.
//
// Judge (from the kit, published in full): z-ai/glm-5.3-flash on OpenRouter,
// pairwise, reasoning effort high. The judge picks the word it would rather
// see printed on a calendar in place of Monday, weighing these, most
// important first:
//   1. Is one word offered as a new name for Monday, a single word with no
//      spaces, and loses to any one-word name for Monday.
//   2. Reads as a name rather than a description, a mood or a joke that has
//      to be explained.
//   3. Is easy to say out loud and to remember after hearing it only once.
//   4. Fits the feel of the first day of a working week, brisk rather than
//      gloomy.
//   5. Slides into ordinary sentences wherever the word Monday would go.
// Cleverness for its own sake does not count.
//
// Ten candidates were scored 1-5 per criterion (brief order):
//
//   Word    len  C1 C2 C3 C4 C5  Total  Why
//   Dawn     4    5  5  5  5  5    25    A real given name, not a description;
//                                       dawn is the start of the day, so it
//                                       maps straight onto the start of the
//                                       week: brisk, fresh light, never
//                                       gloomy. "See you Dawn", "on Dawn",
//                                       "Dawn morning" all read naturally.
//   Nova     4    5  5  5  4  5    24    Also a given name and easy to say, but
//                                       a nova is an exploding star: "new"
//                                       with a violent, distant edge, a notch
//                                       below Dawn on the first-day feel.
//   Alpha    5    5  4  5  5  4    23    First letter, so first day, and brisk;
//                                       but it also reads as a label or grade
//                                       ("Alpha team"), which costs it on
//                                       reading as a name and on sliding into
//                                       sentences.
//   Dash     4    5  4  5  4  4    22    Brisk and short, a nickname-name; but
//                                       "dash" is first a verb and a
//                                       punctuation mark, so it leans
//                                       description rather than name.
//   Aurora   6    5  5  4  4  4    22    A given name and the dawn goddess, but
//                                       six letters and three syllables: harder
//                                       to hold after one hearing, heavier in
//                                       a sentence than Dawn.
//   Rise     4    5  4  5  4  4    22    Sunrise connotation, brisk; but "rise"
//                                       is a verb first, so it reads less like
//                                       a name than Dawn does.
//   Elio     4    5  5  4  3  4    21    A given name meaning sun, but it says
//                                       nothing about the first day, and its
//                                       pronunciation is ambiguous on first
//                                       hearing (EL-ee-oh / eh-LEE-oh).
//   Sol      3    5  4  5  3  4    21    Shortest of all (3 bytes, a tie-break
//                                       edge), a name and the sun; but it
//                                       carries no first-day signal at all.
//   Blitz    5    5  3  5  4  3    20    Punchy and brisk, but it reads as a
//                                       play or an attack, not a name, and
//                                       "on Blitz" sits awkwardly in a sentence.
//   Vega     4    5  4  4  2  4    19    A star name, easy to say; but it has no
//                                       first-day or working-week feel at all.
//
// Rejected outright before scoring: Startday / Newday / Firstday / Daybreak
// (descriptions, fail criterion 2), Hustle / Motivation / Fresh (moods,
// fail criterion 2), Lundi / Montag (Monday translated, cleverness for its
// own sake), Luna (Monday already means moon-day, so it is a synonym, not a
// new name, and carries no brisk first-day feel).
//
// Winner: Dawn. 25/25, 4 characters. It is the only candidate that is a
// long-established given name AND literally means a beginning: the first
// light of the day standing in for the first day of the week. No
// explanation is needed to see it on a calendar, it is one syllable, and it
// is shorter than every rival except Sol, which it beats by 4 points.
//
// Deterministic, no network, no input, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = "Dawn";

// Gate: 1-20 characters, one word, no spaces, not only whitespace —
// mirrors the sealed scorer, so an invalid file can never reach the judge.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 20) {
  throw new Error(`entry is ${chars} characters, outside the 1-20 gate`);
}
if (ENTRY.trim().length === 0 || /\s/.test(ENTRY)) {
  throw new Error("entry must be a single word with no spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back check: the file on disk must be byte-identical to ENTRY.
// A silent short write would fail the gate and cost the entry its place.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match ENTRY");
}

console.log(`entry.txt written (${chars} chars): ${ENTRY}`);
