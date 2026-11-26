// The Dog Reviews the Mailman — one funny one-line review a dog gives the mailman.
// Twelve original drafts were duelled pairwise against the judge's brief
// (on-topic, dog's side of the visit, dog voice, tight turn at the end,
// specific to this dog and this mailman). The winner is DRAFTS[1]:
// a grievance with a sensory detail, a review-format turn, and a dog's
// vocabulary throughout. Runner-up was the bribe draft at index 11.
import { mkdirSync, writeFileSync } from "node:fs";

const DRAFTS: string[] = [
  "Five stars for the snacks, zero for the teasing — he dangles the biscuit, I guard the gate, and somehow he still leaves without a single bite taken out of him.",
  "He comes every day reeking of every dog on the street, squeaky shoes and all, then has the nerve to call ME the aggressive one. One star. Would bark again.",
  "Great service, terrible boundaries: he shoves paper through MY door, in MY house, then acts surprised when I file a formal complaint with my teeth.",
  "I have chased this man for three years and he still shows up every morning. Either he's brave, or he enjoys it. Either way, the fence stays between us.",
  "He rings twice, runs, and leaves the good stuff on the porch like a tribute. Four stars — docked one because he never once stayed to be properly sniffed.",
  "The uniform is new, the route is the same, and the fear in his eyes when I lean on the gate is exactly how I like it. Reliable. Predictable. Delicious.",
  "He delivers to every house on the street, but only mine gets the full security inspection. Five stars for consistency, zero for the squeaky shoes.",
  "I barked, he flinched, the letters still arrived. Honestly? Respect. He is the only visitor who never once tried to pet me without asking the gate first.",
  "Two stars: he brings the mail but never the steak I can smell in his bag, and he calls my barking 'a disturbance', like the fence isn't my whole job.",
  "Every morning he strolls up like he owns the path, drops paper in my slot, and leaves. I have filed 847 complaints. He has answered none. Five stars for the drama.",
  "He is late on Tuesdays, early on Fridays, and always smells faintly of the spaniel two doors down. I allow it. The mail must flow, and so must the gossip.",
  "I gave him one star because he never brings me anything — then he left a biscuit on the gatepost. I am changing it to five. This review is not for sale.",
];

const WINNER = 1;

// Always write exactly one line to /output/entry.txt, ignoring argv and any
// OUTPUT_DIR environment variable. Never remove the output directory itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", DRAFTS[WINNER] + "\n", "utf8");
