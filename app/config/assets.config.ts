export type Photo = { file: string; alt: string; focal: string; caption?: string };

export const PHOTOS = {
  "table": { file: "cyber-hub-social.jpg", alt: "Our booth table on the right at Socials, CyberHub", focal: "100% 60%" },
  "her-1": { file: "photo-01.jpg", alt: "Close-up portrait looking at the camera", focal: "50% 48%", caption: "(proof you’re hot)" },
  "her-2": { file: "photo-02.jpg", alt: "Smiling on the beach at dusk", focal: "49% 66%" },
  "us-1": { file: "apology-photo.jpg", alt: "The two of us smiling together beneath evening string lights", focal: "50% 62%" },
} satisfies Record<string, Photo>;

export const ASSETS = {
  table: "table",
  memory: "her-1",
  birthday: "her-2",
  apology: "us-1",
  audio: "audio/earrings.mp3",
  still: "stills/rom-com-still.jpg",
  stillFocal: "50% 46%",
  still2: "stills/rom-com-still-2.jpg",
  still2Focal: "50% 35%",
} as const;

export type AssetManifest = {
  audio: string | null;
  table: Photo | null;
  still: string | null;
  still2: string | null;
  apology: Photo | null;
  memory: Photo | null;
  birthday: Photo | null;
};
