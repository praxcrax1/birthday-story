import { CONFIG } from "./settings";

export type SceneKind =
  | "cover" | "table" | "text" | "film"
  | "photo" | "quietBlank" | "apology"
  | "achievement" | "wheelchair" | "ending";

export type SceneConfig = {
  id: string;
  chapter: 0 | 1 | 2 | 3 | 4;
  kind: SceneKind;
  text?: readonly string[];
  label?: string;
  art?: "badminton" | "pasta" | "dessert";
  still?: "still" | "still2";
  on?: { audio?: number; confetti?: "achievement" | "final"; wheelchair?: boolean };
};

export const STORY: readonly SceneConfig[] = [
  { id: "cover", chapter: 0, kind: "cover", text: ["Hi Akanksha,", "I made you something. Hope you like it."], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "table-photo", chapter: 1, kind: "table", label: "20/02/2025", text: [
    "We met at Socials, CyberHub, on our first date. This was our table."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "first-date", chapter: 1, kind: "text", text: [
    "I was sick that day.",
    "Blowing my nose, one\u00A0Dolo\u00A0in, praying for the best."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "drinks", chapter: 1, kind: "text", text: [
    "Then I ordered a drink, and we talked for hours.",
    "Somewhere in there, I forgot I was sick."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "clicked", chapter: 1, kind: "text", text: [
    "It felt effortless.",
    "We clicked, instantly."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "pg", chapter: 1, kind: "text", text: [
    "Then you sneaked me into your\u00A0PG, and one thing led to another.",
    "I knew I was in for an adventure."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "gem", chapter: 2, kind: "text", text: [
    "As I got to know you\u00A0better, I\u00A0could\u00A0tell you’re a gem of a person.",
    "You’re smart, caring, mature and funny (more\u00A0than\u00A0me\u00A0lol), and honestly, hot."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "portrait", chapter: 2, kind: "photo", on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "choices", chapter: 2, kind: "text", text: [
    "I think everybody should listen to you because you’re always right and your\u00A0choices are always goated."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "games", chapter: 2, kind: "text", text: [
    "Playing Wordle and Connections with\u00A0you is always fun. Okay,\u00A0not\u00A0that\u00A0much. You\u00A0always beat me at Wordle, and I can’t solve Connections for the love of god without your help."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "games-b", chapter: 2, kind: "text", text: [
    "Here is a challenge for you"
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "badminton", chapter: 2, kind: "text", text: ["But I did beat you at badminton. (Only sometimes though — you\u00A0gave me tough competition.)"], art: "badminton", on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "pasta", chapter: 2, kind: "text", text: [
    "I’m too lazy to cook, but somehow I always enjoyed doing\u00A0it with you and making\u00A0you eat all the things I made."
  ], art: "pasta", on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "pasta-b", chapter: 2, kind: "text", text: [
    "Your caramelized onion, garlic and mushroom pasta recipe has become my signature dish."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "tv", chapter: 2, kind: "film", still: "still", text: [
    "I wasn’t much of a rom‑com fan and had barely seen any, but you legit changed my opinion about them.",
    "You always have good movie recs."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "tv-2", chapter: 2, kind: "film", still: "still2", text: [
    "This one too. Gotta finish watching part 2 and 3."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "tv-b", chapter: 2, kind: "text", text: [
    "I’d say the same for trash TV, it’s\u00A0low-key fun to watch with you."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "dessert", chapter: 2, kind: "text", text: ["I shall always say no to dessert, unless it’s with you."], art: "dessert", on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "detail", chapter: 2, kind: "text", text: [
    "I love how you have an eye for every little detail about the people you care about, and I think that is my favorite thing about you."
  ], on: { audio: CONFIG.AUDIO_NORMAL_VOLUME } },
  { id: "quiet-in", chapter: 3, kind: "quietBlank", on: { audio: 0 } },
  { id: "sorry-a", chapter: 3, kind: "text", text: ["We had a good thing going, and I know I messed up."], on: { audio: 0 } },
  { id: "sorry-b", chapter: 3, kind: "text", text: ["I’m sorry for the\u00A0hurt I caused you.", "You deserved better from me."], on: { audio: 0 } },
  { id: "sorry-c", chapter: 3, kind: "text", text: ["I know how much you wanted this to work."], on: { audio: 0 } },
  { id: "sorry-d", chapter: 3, kind: "text", text: ["So did I."], on: { audio: 0 } },
  { id: "apology", chapter: 3, kind: "apology", text: ["Whatever happens, I’m grateful for what we had."], on: { audio: 0 } },
  { id: "quiet-out", chapter: 3, kind: "quietBlank", on: { audio: 0 } },
  { id: "anyway", chapter: 4, kind: "text", text: ["Anyway...", "You’re turning 23."], on: { audio: CONFIG.AUDIO_RETURN_VOLUME } },
  { id: "achievement", chapter: 4, kind: "achievement", text: ["Achievement unlocked", "UNC STATUS"], on: { audio: CONFIG.AUDIO_RETURN_VOLUME, confetti: "achievement" } },
  { id: "wheelchair", chapter: 4, kind: "wheelchair", text: ["I’d gift you a wheelchair if you were here.", "but yk logistics"], on: { audio: CONFIG.AUDIO_RETURN_VOLUME, wheelchair: true } },
  { id: "wish", chapter: 4, kind: "text", text: ["Big shout-out to your mom\u00A0and\u00A0dad.", "I’m a big fan of their work.", "I hope you have a blast and I hope this year takes you everywhere you’ve been wanting to go."], on: { audio: CONFIG.AUDIO_RETURN_VOLUME, confetti: "final" } },
  { id: "ending", chapter: 4, kind: "ending", text: ["Happy birthday, Akanksha.", "Peace out. xoxo"], on: { audio: CONFIG.AUDIO_RETURN_VOLUME } },
];
